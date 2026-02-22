-- ============================================================================
-- HUFFAADH CONNECT UGANDA (HCU) - ENTERPRISE DATABASE SCHEMA
-- ============================================================================
-- Version: 1.0
-- Created: December 4, 2025
-- Description: Fully normalized relational database schema for managing
--              Huffaadh members, programs, events, donations, partnerships,
--              districts, and training activities across Uganda.
-- ============================================================================

-- Enable UUID extension (PostgreSQL)
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- CORE ENTITIES
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Districts/Chapters Table
-- Manages geographical regions and local chapters
-- ----------------------------------------------------------------------------
CREATE TABLE districts (
    district_id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    region VARCHAR(50) NOT NULL, -- e.g., Central, Eastern, Northern, Western
    code VARCHAR(20) UNIQUE, -- e.g., UGA-KLA, UGA-MBR
    description TEXT,
    coordinator_name VARCHAR(100),
    coordinator_phone VARCHAR(20),
    coordinator_email VARCHAR(100),
    address TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    established_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    INDEX idx_districts_region (region),
    INDEX idx_districts_is_active (is_active)
);

-- ----------------------------------------------------------------------------
-- Roles Table
-- Defines system-wide roles for RBAC
-- ----------------------------------------------------------------------------
CREATE TABLE roles (
    role_id BIGSERIAL PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL UNIQUE,
    role_code VARCHAR(20) NOT NULL UNIQUE, -- e.g., FOUNDER, PROG_LEAD, COMM_LEAD
    description TEXT,
    level INT NOT NULL DEFAULT 100, -- Higher level = more permissions (e.g., Founder=1000, Volunteer=100)
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_roles_code (role_code),
    INDEX idx_roles_level (level)
);

-- ----------------------------------------------------------------------------
-- Permissions Table
-- Granular permissions for actions across the system
-- ----------------------------------------------------------------------------
CREATE TABLE permissions (
    permission_id BIGSERIAL PRIMARY KEY,
    permission_name VARCHAR(100) NOT NULL UNIQUE,
    permission_code VARCHAR(50) NOT NULL UNIQUE, -- e.g., CREATE_EVENT, APPROVE_DONATION
    resource VARCHAR(50) NOT NULL, -- e.g., events, donations, huffaadh
    action VARCHAR(50) NOT NULL, -- e.g., create, read, update, delete, approve
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_permissions_resource (resource),
    INDEX idx_permissions_code (permission_code)
);

-- ----------------------------------------------------------------------------
-- Role Permissions Junction Table
-- Maps roles to their permissions (many-to-many)
-- ----------------------------------------------------------------------------
CREATE TABLE role_permissions (
    role_permission_id BIGSERIAL PRIMARY KEY,
    role_id BIGINT NOT NULL,
    permission_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (role_id) REFERENCES roles(role_id) ON DELETE CASCADE,
    FOREIGN KEY (permission_id) REFERENCES permissions(permission_id) ON DELETE CASCADE,
    UNIQUE KEY unique_role_permission (role_id, permission_id),
    
    INDEX idx_role_permissions_role (role_id),
    INDEX idx_role_permissions_permission (permission_id)
);

-- ----------------------------------------------------------------------------
-- Users Table
-- System users with authentication and authorization
-- ----------------------------------------------------------------------------
CREATE TABLE users (
    user_id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    phone VARCHAR(20),
    district_id BIGINT,
    role_id BIGINT NOT NULL,
    profile_image_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    is_email_verified BOOLEAN DEFAULT FALSE,
    is_phone_verified BOOLEAN DEFAULT FALSE,
    last_login_at TIMESTAMP,
    password_changed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    FOREIGN KEY (district_id) REFERENCES districts(district_id) ON DELETE SET NULL,
    FOREIGN KEY (role_id) REFERENCES roles(role_id) ON DELETE RESTRICT,
    
    INDEX idx_users_email (email),
    INDEX idx_users_username (username),
    INDEX idx_users_district (district_id),
    INDEX idx_users_role (role_id),
    INDEX idx_users_is_active (is_active)
);

-- ----------------------------------------------------------------------------
-- Huffaadh Table
-- Registered Huffaadh (people who have memorized the Qur'an)
-- ----------------------------------------------------------------------------
CREATE TABLE huffaadh (
    huffaadh_id BIGSERIAL PRIMARY KEY,
    user_id BIGINT UNIQUE, -- Links to users table if they have a system account
    registration_number VARCHAR(50) UNIQUE NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    other_names VARCHAR(100),
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    date_of_birth DATE NOT NULL,
    national_id VARCHAR(50) UNIQUE,
    email VARCHAR(100),
    phone VARCHAR(20),
    alternative_phone VARCHAR(20),
    district_id BIGINT NOT NULL,
    current_address TEXT,
    permanent_address TEXT,
    
    -- Qur'an Memorization Details
    memorization_completion_date DATE,
    certification_institution VARCHAR(200),
    certification_number VARCHAR(100),
    certification_date DATE,
    memorization_method VARCHAR(100), -- e.g., Madrasa, Online, Self-study
    tajweed_level ENUM('Beginner', 'Intermediate', 'Advanced', 'Expert') DEFAULT 'Intermediate',
    
    -- Education & Occupation
    education_level VARCHAR(50),
    occupation VARCHAR(100),
    employer VARCHAR(200),
    
    -- Emergency Contact
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(20),
    emergency_contact_relationship VARCHAR(50),
    
    -- Membership Details
    membership_status ENUM('Active', 'Inactive', 'Suspended', 'Alumni') DEFAULT 'Active',
    membership_date DATE NOT NULL,
    membership_expiry_date DATE,
    
    -- Profile
    profile_image_url TEXT,
    bio TEXT,
    skills TEXT, -- JSON or comma-separated
    interests TEXT, -- JSON or comma-separated
    
    -- Meta
    is_verified BOOLEAN DEFAULT FALSE,
    verified_by BIGINT, -- user_id of verifier
    verified_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL,
    FOREIGN KEY (district_id) REFERENCES districts(district_id) ON DELETE RESTRICT,
    FOREIGN KEY (verified_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_huffaadh_district (district_id),
    INDEX idx_huffaadh_status (membership_status),
    INDEX idx_huffaadh_registration (registration_number),
    INDEX idx_huffaadh_email (email),
    INDEX idx_huffaadh_phone (phone)
);

-- ============================================================================
-- PROGRAMS & ACTIVITIES
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Program Categories Table
-- Categories for different types of programs
-- ----------------------------------------------------------------------------
CREATE TABLE program_categories (
    category_id BIGSERIAL PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE,
    category_code VARCHAR(50) NOT NULL UNIQUE, -- e.g., QURAN_REV, SKILLS_TRAIN
    description TEXT,
    icon_url TEXT,
    color_code VARCHAR(7), -- Hex color for UI
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_program_categories_code (category_code)
);

-- ----------------------------------------------------------------------------
-- Programs Table
-- Main programs like Qur'an revision, skills training, 40 Huffaadh project
-- ----------------------------------------------------------------------------
CREATE TABLE programs (
    program_id BIGSERIAL PRIMARY KEY,
    category_id BIGINT NOT NULL,
    program_name VARCHAR(200) NOT NULL,
    program_code VARCHAR(50) UNIQUE,
    description TEXT,
    objectives TEXT,
    
    -- Program Details
    program_type ENUM('Recurring', 'One-time', 'Continuous') DEFAULT 'Recurring',
    duration_weeks INT,
    target_participants INT,
    minimum_participants INT,
    maximum_participants INT,
    
    -- Scheduling
    start_date DATE,
    end_date DATE,
    frequency VARCHAR(50), -- e.g., Weekly, Monthly, Daily
    
    -- Location
    delivery_mode ENUM('Online', 'Offline', 'Hybrid') DEFAULT 'Offline',
    district_id BIGINT,
    venue TEXT,
    
    -- Management
    coordinator_id BIGINT, -- user_id of program coordinator
    budget DECIMAL(15, 2),
    funding_source VARCHAR(200),
    
    -- Status
    status ENUM('Planning', 'Active', 'Completed', 'Cancelled', 'On Hold') DEFAULT 'Planning',
    registration_open BOOLEAN DEFAULT TRUE,
    registration_deadline DATE,
    
    -- Media
    banner_image_url TEXT,
    attachments TEXT, -- JSON array of file URLs
    
    -- Meta
    created_by BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    FOREIGN KEY (category_id) REFERENCES program_categories(category_id) ON DELETE RESTRICT,
    FOREIGN KEY (district_id) REFERENCES districts(district_id) ON DELETE SET NULL,
    FOREIGN KEY (coordinator_id) REFERENCES users(user_id) ON DELETE SET NULL,
    FOREIGN KEY (created_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_programs_category (category_id),
    INDEX idx_programs_district (district_id),
    INDEX idx_programs_status (status),
    INDEX idx_programs_dates (start_date, end_date),
    INDEX idx_programs_coordinator (coordinator_id)
);

-- ----------------------------------------------------------------------------
-- Program Sessions Table
-- Individual sessions within a program
-- ----------------------------------------------------------------------------
CREATE TABLE program_sessions (
    session_id BIGSERIAL PRIMARY KEY,
    program_id BIGINT NOT NULL,
    session_number INT NOT NULL,
    session_title VARCHAR(200) NOT NULL,
    session_description TEXT,
    
    -- Scheduling
    session_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    duration_minutes INT,
    
    -- Location
    delivery_mode ENUM('Online', 'Offline', 'Hybrid') DEFAULT 'Offline',
    venue TEXT,
    meeting_link TEXT,
    meeting_password VARCHAR(100),
    
    -- Facilitator
    facilitator_id BIGINT, -- user_id or external trainer
    facilitator_name VARCHAR(100),
    
    -- Resources
    materials_url TEXT,
    recording_url TEXT,
    notes TEXT,
    
    -- Status
    status ENUM('Scheduled', 'In Progress', 'Completed', 'Cancelled') DEFAULT 'Scheduled',
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (program_id) REFERENCES programs(program_id) ON DELETE CASCADE,
    FOREIGN KEY (facilitator_id) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_program_sessions_program (program_id),
    INDEX idx_program_sessions_date (session_date),
    INDEX idx_program_sessions_status (status)
);

-- ----------------------------------------------------------------------------
-- Huffaadh Program Enrollments (Many-to-Many)
-- ----------------------------------------------------------------------------
CREATE TABLE huffaadh_programs (
    enrollment_id BIGSERIAL PRIMARY KEY,
    huffaadh_id BIGINT NOT NULL,
    program_id BIGINT NOT NULL,
    
    enrollment_date DATE NOT NULL,
    enrollment_status ENUM('Enrolled', 'Waitlisted', 'Completed', 'Dropped', 'Expelled') DEFAULT 'Enrolled',
    completion_date DATE,
    completion_status ENUM('Passed', 'Failed', 'Incomplete') NULL,
    
    -- Performance Metrics
    attendance_percentage DECIMAL(5, 2),
    participation_score DECIMAL(5, 2),
    final_score DECIMAL(5, 2),
    
    -- Certificates
    certificate_issued BOOLEAN DEFAULT FALSE,
    certificate_number VARCHAR(100),
    certificate_issued_date DATE,
    certificate_url TEXT,
    
    notes TEXT,
    enrolled_by BIGINT, -- user_id who enrolled them
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (huffaadh_id) REFERENCES huffaadh(huffaadh_id) ON DELETE CASCADE,
    FOREIGN KEY (program_id) REFERENCES programs(program_id) ON DELETE CASCADE,
    FOREIGN KEY (enrolled_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    UNIQUE KEY unique_enrollment (huffaadh_id, program_id),
    
    INDEX idx_huffaadh_programs_huffaadh (huffaadh_id),
    INDEX idx_huffaadh_programs_program (program_id),
    INDEX idx_huffaadh_programs_status (enrollment_status)
);

-- ----------------------------------------------------------------------------
-- Session Attendance Tracking
-- ----------------------------------------------------------------------------
CREATE TABLE session_attendance (
    attendance_id BIGSERIAL PRIMARY KEY,
    session_id BIGINT NOT NULL,
    huffaadh_id BIGINT NOT NULL,
    
    attendance_status ENUM('Present', 'Absent', 'Late', 'Excused') NOT NULL,
    check_in_time TIMESTAMP,
    check_out_time TIMESTAMP,
    
    notes TEXT,
    recorded_by BIGINT, -- user_id who recorded attendance
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (session_id) REFERENCES program_sessions(session_id) ON DELETE CASCADE,
    FOREIGN KEY (huffaadh_id) REFERENCES huffaadh(huffaadh_id) ON DELETE CASCADE,
    FOREIGN KEY (recorded_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    UNIQUE KEY unique_session_attendance (session_id, huffaadh_id),
    
    INDEX idx_session_attendance_session (session_id),
    INDEX idx_session_attendance_huffaadh (huffaadh_id),
    INDEX idx_session_attendance_status (attendance_status)
);

-- ============================================================================
-- EVENTS MANAGEMENT
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Events Table
-- Public events, webinars, workshops, conferences, etc.
-- ----------------------------------------------------------------------------
CREATE TABLE events (
    event_id BIGSERIAL PRIMARY KEY,
    event_name VARCHAR(200) NOT NULL,
    event_code VARCHAR(50) UNIQUE,
    event_type ENUM('Webinar', 'Workshop', 'Conference', 'Seminar', 'Fundraiser', 'Social', 'Other') NOT NULL,
    description TEXT,
    
    -- Scheduling
    event_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    timezone VARCHAR(50) DEFAULT 'Africa/Kampala',
    
    -- Location
    delivery_mode ENUM('Online', 'Offline', 'Hybrid') DEFAULT 'Offline',
    district_id BIGINT,
    venue TEXT,
    venue_address TEXT,
    venue_capacity INT,
    meeting_link TEXT,
    meeting_password VARCHAR(100),
    
    -- Registration
    registration_required BOOLEAN DEFAULT TRUE,
    registration_open BOOLEAN DEFAULT TRUE,
    registration_deadline TIMESTAMP,
    max_attendees INT,
    registration_fee DECIMAL(10, 2) DEFAULT 0.00,
    
    -- Organizer
    organizer_id BIGINT, -- user_id
    contact_person VARCHAR(100),
    contact_email VARCHAR(100),
    contact_phone VARCHAR(20),
    
    -- Media & Resources
    banner_image_url TEXT,
    poster_url TEXT,
    agenda_url TEXT,
    recording_url TEXT,
    photos_url TEXT, -- JSON array
    
    -- Visibility
    is_public BOOLEAN DEFAULT TRUE,
    is_featured BOOLEAN DEFAULT FALSE,
    published_at TIMESTAMP,
    
    -- Status
    status ENUM('Draft', 'Published', 'Ongoing', 'Completed', 'Cancelled') DEFAULT 'Draft',
    
    created_by BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    FOREIGN KEY (district_id) REFERENCES districts(district_id) ON DELETE SET NULL,
    FOREIGN KEY (organizer_id) REFERENCES users(user_id) ON DELETE SET NULL,
    FOREIGN KEY (created_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_events_date (event_date),
    INDEX idx_events_type (event_type),
    INDEX idx_events_district (district_id),
    INDEX idx_events_status (status),
    INDEX idx_events_is_public (is_public)
);

-- ----------------------------------------------------------------------------
-- Event Registrations (Many-to-Many: Events ↔ Huffaadh)
-- ----------------------------------------------------------------------------
CREATE TABLE event_registrations (
    registration_id BIGSERIAL PRIMARY KEY,
    event_id BIGINT NOT NULL,
    huffaadh_id BIGINT,
    
    -- Guest Information (for non-Huffaadh attendees)
    guest_name VARCHAR(100),
    guest_email VARCHAR(100),
    guest_phone VARCHAR(20),
    guest_organization VARCHAR(200),
    
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    registration_status ENUM('Registered', 'Confirmed', 'Cancelled', 'Waitlisted') DEFAULT 'Registered',
    
    -- Attendance
    attended BOOLEAN DEFAULT FALSE,
    check_in_time TIMESTAMP,
    
    -- Payment (if applicable)
    payment_status ENUM('Pending', 'Paid', 'Refunded', 'Waived') DEFAULT 'Pending',
    amount_paid DECIMAL(10, 2) DEFAULT 0.00,
    payment_reference VARCHAR(100),
    
    notes TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE,
    FOREIGN KEY (huffaadh_id) REFERENCES huffaadh(huffaadh_id) ON DELETE SET NULL,
    
    INDEX idx_event_registrations_event (event_id),
    INDEX idx_event_registrations_huffaadh (huffaadh_id),
    INDEX idx_event_registrations_status (registration_status)
);

-- ----------------------------------------------------------------------------
-- Event Speakers/Facilitators
-- ----------------------------------------------------------------------------
CREATE TABLE event_speakers (
    speaker_id BIGSERIAL PRIMARY KEY,
    event_id BIGINT NOT NULL,
    
    speaker_name VARCHAR(100) NOT NULL,
    speaker_title VARCHAR(200),
    speaker_organization VARCHAR(200),
    speaker_bio TEXT,
    speaker_photo_url TEXT,
    speaker_email VARCHAR(100),
    speaker_phone VARCHAR(20),
    
    topic VARCHAR(200),
    presentation_order INT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE,
    
    INDEX idx_event_speakers_event (event_id)
);

-- ============================================================================
-- DONATIONS & FUNDRAISING
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Donors Table
-- Individuals or organizations who donate
-- ----------------------------------------------------------------------------
CREATE TABLE donors (
    donor_id BIGSERIAL PRIMARY KEY,
    donor_type ENUM('Individual', 'Organization', 'Foundation', 'Corporate') NOT NULL,
    
    -- Individual Details
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    
    -- Organization Details
    organization_name VARCHAR(200),
    organization_type VARCHAR(100),
    
    -- Contact
    email VARCHAR(100),
    phone VARCHAR(20),
    alternative_phone VARCHAR(20),
    address TEXT,
    city VARCHAR(100),
    country VARCHAR(100) DEFAULT 'Uganda',
    
    -- Tax & Legal
    tax_id VARCHAR(50),
    is_anonymous BOOLEAN DEFAULT FALSE,
    
    -- Preferences
    communication_preference ENUM('Email', 'Phone', 'SMS', 'WhatsApp', 'None') DEFAULT 'Email',
    newsletter_subscribed BOOLEAN DEFAULT TRUE,
    
    -- Stats
    total_donated DECIMAL(15, 2) DEFAULT 0.00,
    donation_count INT DEFAULT 0,
    first_donation_date DATE,
    last_donation_date DATE,
    
    -- Recognition
    donor_level ENUM('Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond') NULL,
    
    notes TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    INDEX idx_donors_email (email),
    INDEX idx_donors_type (donor_type),
    INDEX idx_donors_level (donor_level)
);

-- ----------------------------------------------------------------------------
-- Donation Campaigns
-- Specific fundraising campaigns or appeals
-- ----------------------------------------------------------------------------
CREATE TABLE donation_campaigns (
    campaign_id BIGSERIAL PRIMARY KEY,
    campaign_name VARCHAR(200) NOT NULL,
    campaign_code VARCHAR(50) UNIQUE,
    description TEXT,
    
    -- Goals
    goal_amount DECIMAL(15, 2) NOT NULL,
    current_amount DECIMAL(15, 2) DEFAULT 0.00,
    
    -- Timing
    start_date DATE NOT NULL,
    end_date DATE,
    
    -- Purpose
    purpose VARCHAR(200),
    beneficiary_description TEXT,
    
    -- Status
    status ENUM('Draft', 'Active', 'Completed', 'Cancelled') DEFAULT 'Draft',
    is_featured BOOLEAN DEFAULT FALSE,
    
    -- Media
    banner_image_url TEXT,
    video_url TEXT,
    
    created_by BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (created_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_donation_campaigns_status (status),
    INDEX idx_donation_campaigns_dates (start_date, end_date)
);

-- ----------------------------------------------------------------------------
-- Donations Table
-- Individual donation transactions
-- ----------------------------------------------------------------------------
CREATE TABLE donations (
    donation_id BIGSERIAL PRIMARY KEY,
    donor_id BIGINT NOT NULL,
    campaign_id BIGINT,
    
    -- Amount
    amount DECIMAL(15, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'UGX',
    
    -- Transaction Details
    donation_date DATE NOT NULL,
    donation_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    payment_method ENUM('Cash', 'Mobile Money', 'Bank Transfer', 'Credit Card', 'Cheque', 'Other') NOT NULL,
    transaction_reference VARCHAR(100),
    
    -- Purpose
    purpose VARCHAR(200),
    is_recurring BOOLEAN DEFAULT FALSE,
    recurring_frequency ENUM('Weekly', 'Monthly', 'Quarterly', 'Yearly') NULL,
    
    -- Receipt
    receipt_number VARCHAR(50) UNIQUE,
    receipt_issued BOOLEAN DEFAULT FALSE,
    receipt_issued_date DATE,
    receipt_url TEXT,
    
    -- Status
    status ENUM('Pending', 'Completed', 'Failed', 'Refunded') DEFAULT 'Pending',
    
    -- Acknowledgment
    acknowledgment_sent BOOLEAN DEFAULT FALSE,
    acknowledgment_sent_date DATE,
    
    notes TEXT,
    
    recorded_by BIGINT, -- user_id who recorded the donation
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (donor_id) REFERENCES donors(donor_id) ON DELETE RESTRICT,
    FOREIGN KEY (campaign_id) REFERENCES donation_campaigns(campaign_id) ON DELETE SET NULL,
    FOREIGN KEY (recorded_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_donations_donor (donor_id),
    INDEX idx_donations_campaign (campaign_id),
    INDEX idx_donations_date (donation_date),
    INDEX idx_donations_status (status),
    INDEX idx_donations_receipt (receipt_number)
);

-- ============================================================================
-- PARTNERSHIPS
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Partners Table
-- Schools, mosques, NGOs, sponsors, government agencies
-- ----------------------------------------------------------------------------
CREATE TABLE partners (
    partner_id BIGSERIAL PRIMARY KEY,
    partner_type ENUM('School', 'Mosque', 'NGO', 'Corporate', 'Government', 'Foundation', 'Other') NOT NULL,
    
    partner_name VARCHAR(200) NOT NULL,
    partner_code VARCHAR(50) UNIQUE,
    description TEXT,
    
    -- Contact Information
    primary_contact_name VARCHAR(100),
    primary_contact_title VARCHAR(100),
    primary_contact_email VARCHAR(100),
    primary_contact_phone VARCHAR(20),
    
    -- Address
    address TEXT,
    city VARCHAR(100),
    district_id BIGINT,
    country VARCHAR(100) DEFAULT 'Uganda',
    
    -- Legal
    registration_number VARCHAR(100),
    tax_id VARCHAR(50),
    
    -- Partnership Details
    partnership_type ENUM('Financial', 'In-Kind', 'Technical', 'Strategic', 'Advocacy') NOT NULL,
    partnership_status ENUM('Prospective', 'Active', 'Inactive', 'Terminated') DEFAULT 'Prospective',
    partnership_start_date DATE,
    partnership_end_date DATE,
    
    -- Agreement
    mou_signed BOOLEAN DEFAULT FALSE,
    mou_signed_date DATE,
    mou_document_url TEXT,
    
    -- Social Media
    website VARCHAR(200),
    facebook VARCHAR(200),
    twitter VARCHAR(200),
    linkedin VARCHAR(200),
    
    logo_url TEXT,
    notes TEXT,
    
    created_by BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    FOREIGN KEY (district_id) REFERENCES districts(district_id) ON DELETE SET NULL,
    FOREIGN KEY (created_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_partners_type (partner_type),
    INDEX idx_partners_status (partnership_status),
    INDEX idx_partners_district (district_id)
);

-- ----------------------------------------------------------------------------
-- Partner Programs/Events (Many-to-Many)
-- Links partners to programs or events they support
-- ----------------------------------------------------------------------------
CREATE TABLE partner_programs (
    partner_program_id BIGSERIAL PRIMARY KEY,
    partner_id BIGINT NOT NULL,
    program_id BIGINT,
    event_id BIGINT,
    
    contribution_type ENUM('Financial', 'In-Kind', 'Technical', 'Venue', 'Marketing', 'Other') NOT NULL,
    contribution_amount DECIMAL(15, 2),
    contribution_description TEXT,
    
    start_date DATE,
    end_date DATE,
    
    status ENUM('Proposed', 'Confirmed', 'Completed', 'Cancelled') DEFAULT 'Proposed',
    
    notes TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (partner_id) REFERENCES partners(partner_id) ON DELETE CASCADE,
    FOREIGN KEY (program_id) REFERENCES programs(program_id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE,
    
    CHECK ((program_id IS NOT NULL AND event_id IS NULL) OR (program_id IS NULL AND event_id IS NOT NULL)),
    
    INDEX idx_partner_programs_partner (partner_id),
    INDEX idx_partner_programs_program (program_id),
    INDEX idx_partner_programs_event (event_id)
);

-- ============================================================================
-- TRAINING & MATERIALS
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Training Materials Table
-- Educational resources, documents, videos, etc.
-- ----------------------------------------------------------------------------
CREATE TABLE training_materials (
    material_id BIGSERIAL PRIMARY KEY,
    material_type ENUM('Document', 'Video', 'Audio', 'Presentation', 'Worksheet', 'Quiz', 'Other') NOT NULL,
    
    title VARCHAR(200) NOT NULL,
    description TEXT,
    
    -- File Details
    file_url TEXT NOT NULL,
    file_size_kb BIGINT,
    file_format VARCHAR(20),
    
    -- Categorization
    category VARCHAR(100),
    tags TEXT, -- JSON array
    difficulty_level ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Beginner',
    
    -- Association
    program_id BIGINT,
    session_id BIGINT,
    
    -- Access Control
    is_public BOOLEAN DEFAULT FALSE,
    requires_enrollment BOOLEAN DEFAULT TRUE,
    
    -- Stats
    download_count INT DEFAULT 0,
    view_count INT DEFAULT 0,
    
    uploaded_by BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (program_id) REFERENCES programs(program_id) ON DELETE SET NULL,
    FOREIGN KEY (session_id) REFERENCES program_sessions(session_id) ON DELETE SET NULL,
    FOREIGN KEY (uploaded_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_training_materials_type (material_type),
    INDEX idx_training_materials_program (program_id),
    INDEX idx_training_materials_session (session_id)
);

-- ----------------------------------------------------------------------------
-- Achievements & Certifications
-- Tracks achievements and certifications earned by Huffaadh
-- ----------------------------------------------------------------------------
CREATE TABLE achievements (
    achievement_id BIGSERIAL PRIMARY KEY,
    huffaadh_id BIGINT NOT NULL,
    
    achievement_type ENUM('Certificate', 'Badge', 'Award', 'Recognition', 'Milestone') NOT NULL,
    achievement_name VARCHAR(200) NOT NULL,
    description TEXT,
    
    -- Association
    program_id BIGINT,
    event_id BIGINT,
    
    -- Details
    achievement_date DATE NOT NULL,
    certificate_number VARCHAR(100),
    certificate_url TEXT,
    badge_icon_url TEXT,
    
    -- Verification
    issued_by BIGINT, -- user_id
    verified BOOLEAN DEFAULT TRUE,
    
    notes TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (huffaadh_id) REFERENCES huffaadh(huffaadh_id) ON DELETE CASCADE,
    FOREIGN KEY (program_id) REFERENCES programs(program_id) ON DELETE SET NULL,
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE SET NULL,
    FOREIGN KEY (issued_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_achievements_huffaadh (huffaadh_id),
    INDEX idx_achievements_type (achievement_type),
    INDEX idx_achievements_date (achievement_date)
);

-- ============================================================================
-- MEDIA & STORIES
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Stories/Testimonials Table
-- Success stories, testimonials, and narratives
-- ----------------------------------------------------------------------------
CREATE TABLE stories (
    story_id BIGSERIAL PRIMARY KEY,
    story_type ENUM('Testimonial', 'Success Story', 'Impact Story', 'News', 'Update') NOT NULL,
    
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    excerpt TEXT,
    
    -- Author
    huffaadh_id BIGINT,
    author_name VARCHAR(100),
    author_role VARCHAR(100),
    
    -- Media
    featured_image_url TEXT,
    gallery_images TEXT, -- JSON array
    video_url TEXT,
    
    -- Association
    program_id BIGINT,
    event_id BIGINT,
    district_id BIGINT,
    
    -- Publishing
    status ENUM('Draft', 'Published', 'Archived') DEFAULT 'Draft',
    published_at TIMESTAMP,
    is_featured BOOLEAN DEFAULT FALSE,
    
    -- Engagement
    view_count INT DEFAULT 0,
    like_count INT DEFAULT 0,
    share_count INT DEFAULT 0,
    
    created_by BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    FOREIGN KEY (huffaadh_id) REFERENCES huffaadh(huffaadh_id) ON DELETE SET NULL,
    FOREIGN KEY (program_id) REFERENCES programs(program_id) ON DELETE SET NULL,
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE SET NULL,
    FOREIGN KEY (district_id) REFERENCES districts(district_id) ON DELETE SET NULL,
    FOREIGN KEY (created_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_stories_type (story_type),
    INDEX idx_stories_status (status),
    INDEX idx_stories_huffaadh (huffaadh_id),
    INDEX idx_stories_program (program_id),
    INDEX idx_stories_event (event_id),
    INDEX idx_stories_featured (is_featured)
);

-- ----------------------------------------------------------------------------
-- Media Library
-- Central repository for all media assets
-- ----------------------------------------------------------------------------
CREATE TABLE media_library (
    media_id BIGSERIAL PRIMARY KEY,
    media_type ENUM('Image', 'Video', 'Audio', 'Document', 'Other') NOT NULL,
    
    title VARCHAR(200) NOT NULL,
    description TEXT,
    alt_text VARCHAR(200),
    caption TEXT,
    
    -- File Details
    file_url TEXT NOT NULL,
    thumbnail_url TEXT,
    file_size_kb BIGINT,
    file_format VARCHAR(20),
    mime_type VARCHAR(100),
    
    -- Dimensions (for images/videos)
    width_px INT,
    height_px INT,
    duration_seconds INT, -- for video/audio
    
    -- Association
    entity_type VARCHAR(50), -- e.g., 'event', 'program', 'story', 'huffaadh'
    entity_id BIGINT,
    
    -- Categorization
    category VARCHAR(100),
    tags TEXT, -- JSON array
    
    -- Copyright & Attribution
    copyright_holder VARCHAR(200),
    license VARCHAR(100),
    credit VARCHAR(200),
    
    -- Stats
    download_count INT DEFAULT 0,
    view_count INT DEFAULT 0,
    
    uploaded_by BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    FOREIGN KEY (uploaded_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_media_library_type (media_type),
    INDEX idx_media_library_entity (entity_type, entity_id),
    INDEX idx_media_library_category (category)
);

-- ============================================================================
-- VOLUNTEERS & STAFF
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Volunteers Table
-- Community volunteers assisting with various activities
-- ----------------------------------------------------------------------------
CREATE TABLE volunteers (
    volunteer_id BIGSERIAL PRIMARY KEY,
    huffaadh_id BIGINT, -- If volunteer is also a Huffaadh
    user_id BIGINT,
    
    -- Personal Info (if not linked to Huffaadh)
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    email VARCHAR(100),
    phone VARCHAR(20),
    
    -- Volunteering Details
    district_id BIGINT,
    volunteer_role VARCHAR(100), -- e.g., Event Coordinator, Trainer, Mentor
    skills TEXT, -- JSON array
    availability TEXT, -- JSON: days/times available
    
    -- Status
    status ENUM('Active', 'Inactive', 'On Leave') DEFAULT 'Active',
    start_date DATE NOT NULL,
    end_date DATE,
    
    -- Performance
    hours_contributed DECIMAL(10, 2) DEFAULT 0.00,
    tasks_completed INT DEFAULT 0,
    
    notes TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    FOREIGN KEY (huffaadh_id) REFERENCES huffaadh(huffaadh_id) ON DELETE SET NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL,
    FOREIGN KEY (district_id) REFERENCES districts(district_id) ON DELETE SET NULL,
    
    INDEX idx_volunteers_district (district_id),
    INDEX idx_volunteers_status (status),
    INDEX idx_volunteers_huffaadh (huffaadh_id)
);

-- ----------------------------------------------------------------------------
-- Volunteer Assignments
-- Assigns volunteers to programs, events, or tasks
-- ----------------------------------------------------------------------------
CREATE TABLE volunteer_assignments (
    assignment_id BIGSERIAL PRIMARY KEY,
    volunteer_id BIGINT NOT NULL,
    
    assignment_type ENUM('Program', 'Event', 'General Task') NOT NULL,
    program_id BIGINT,
    event_id BIGINT,
    
    task_description TEXT,
    start_date DATE NOT NULL,
    end_date DATE,
    
    hours_allocated DECIMAL(10, 2),
    hours_completed DECIMAL(10, 2) DEFAULT 0.00,
    
    status ENUM('Assigned', 'In Progress', 'Completed', 'Cancelled') DEFAULT 'Assigned',
    
    assigned_by BIGINT, -- user_id
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (volunteer_id) REFERENCES volunteers(volunteer_id) ON DELETE CASCADE,
    FOREIGN KEY (program_id) REFERENCES programs(program_id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_volunteer_assignments_volunteer (volunteer_id),
    INDEX idx_volunteer_assignments_program (program_id),
    INDEX idx_volunteer_assignments_event (event_id),
    INDEX idx_volunteer_assignments_status (status)
);

-- ============================================================================
-- AUDIT & LOGGING
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Audit Logs
-- Comprehensive audit trail for all critical operations
-- ----------------------------------------------------------------------------
CREATE TABLE audit_logs (
    log_id BIGSERIAL PRIMARY KEY,
    
    -- Actor
    user_id BIGINT,
    user_email VARCHAR(100),
    user_ip_address VARCHAR(45),
    user_agent TEXT,
    
    -- Action
    action_type VARCHAR(50) NOT NULL, -- e.g., CREATE, UPDATE, DELETE, LOGIN, LOGOUT
    entity_type VARCHAR(50) NOT NULL, -- e.g., huffaadh, program, event, donation
    entity_id BIGINT,
    
    -- Changes
    old_values TEXT, -- JSON
    new_values TEXT, -- JSON
    changes_summary TEXT,
    
    -- Context
    action_description TEXT,
    severity ENUM('Low', 'Medium', 'High', 'Critical') DEFAULT 'Low',
    
    -- Result
    status ENUM('Success', 'Failure', 'Partial') DEFAULT 'Success',
    error_message TEXT,
    
    -- Metadata
    session_id VARCHAR(100),
    request_id VARCHAR(100),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_audit_logs_user (user_id),
    INDEX idx_audit_logs_entity (entity_type, entity_id),
    INDEX idx_audit_logs_action (action_type),
    INDEX idx_audit_logs_created (created_at),
    INDEX idx_audit_logs_severity (severity)
);

-- ----------------------------------------------------------------------------
-- System Notifications
-- Notifications for users about system events
-- ----------------------------------------------------------------------------
CREATE TABLE notifications (
    notification_id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    
    notification_type ENUM('Info', 'Success', 'Warning', 'Error', 'Alert') DEFAULT 'Info',
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    
    -- Link
    action_url TEXT,
    action_label VARCHAR(100),
    
    -- Association
    entity_type VARCHAR(50),
    entity_id BIGINT,
    
    -- Status
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    
    -- Delivery
    delivery_method ENUM('In-App', 'Email', 'SMS', 'Push') DEFAULT 'In-App',
    sent_at TIMESTAMP,
    
    expires_at TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    
    INDEX idx_notifications_user (user_id),
    INDEX idx_notifications_read (is_read),
    INDEX idx_notifications_created (created_at)
);

-- ============================================================================
-- SYSTEM SETTINGS & CONFIGURATION
-- ============================================================================

-- ----------------------------------------------------------------------------
-- System Settings
-- Application-wide configuration parameters
-- ----------------------------------------------------------------------------
CREATE TABLE system_settings (
    setting_id BIGSERIAL PRIMARY KEY,
    setting_key VARCHAR(100) NOT NULL UNIQUE,
    setting_value TEXT,
    setting_type ENUM('String', 'Number', 'Boolean', 'JSON', 'Date') DEFAULT 'String',
    description TEXT,
    
    is_public BOOLEAN DEFAULT FALSE, -- Can non-admin users see this?
    is_editable BOOLEAN DEFAULT TRUE,
    
    updated_by BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (updated_by) REFERENCES users(user_id) ON DELETE SET NULL,
    
    INDEX idx_system_settings_key (setting_key)
);

-- ============================================================================
-- VIEWS FOR COMMON QUERIES
-- ============================================================================

-- View: Active Huffaadh with District Information
CREATE VIEW vw_active_huffaadh AS
SELECT 
    h.huffaadh_id,
    h.registration_number,
    h.first_name,
    h.last_name,
    h.email,
    h.phone,
    h.gender,
    h.date_of_birth,
    TIMESTAMPDIFF(YEAR, h.date_of_birth, CURDATE()) AS age,
    h.membership_status,
    h.tajweed_level,
    d.name AS district_name,
    d.region AS district_region,
    h.created_at
FROM huffaadh h
LEFT JOIN districts d ON h.district_id = d.district_id
WHERE h.membership_status = 'Active' AND h.deleted_at IS NULL;

-- View: Program Enrollment Summary
CREATE VIEW vw_program_enrollments AS
SELECT 
    p.program_id,
    p.program_name,
    pc.category_name AS program_category,
    COUNT(DISTINCT hp.huffaadh_id) AS total_enrolled,
    COUNT(DISTINCT CASE WHEN hp.enrollment_status = 'Completed' THEN hp.huffaadh_id END) AS total_completed,
    AVG(hp.attendance_percentage) AS avg_attendance,
    AVG(hp.final_score) AS avg_score,
    p.status AS program_status,
    p.start_date,
    p.end_date
FROM programs p
LEFT JOIN program_categories pc ON p.category_id = pc.category_id
LEFT JOIN huffaadh_programs hp ON p.program_id = hp.program_id
WHERE p.deleted_at IS NULL
GROUP BY p.program_id, p.program_name, pc.category_name, p.status, p.start_date, p.end_date;

-- View: Donation Summary by Campaign
CREATE VIEW vw_donation_summary AS
SELECT 
    dc.campaign_id,
    dc.campaign_name,
    dc.goal_amount,
    COALESCE(SUM(d.amount), 0) AS total_raised,
    COUNT(DISTINCT d.donor_id) AS unique_donors,
    COUNT(d.donation_id) AS total_donations,
    dc.start_date,
    dc.end_date,
    dc.status
FROM donation_campaigns dc
LEFT JOIN donations d ON dc.campaign_id = d.campaign_id AND d.status = 'Completed'
GROUP BY dc.campaign_id, dc.campaign_name, dc.goal_amount, dc.start_date, dc.end_date, dc.status;

-- View: Upcoming Events
CREATE VIEW vw_upcoming_events AS
SELECT 
    e.event_id,
    e.event_name,
    e.event_type,
    e.event_date,
    e.start_time,
    e.end_time,
    e.delivery_mode,
    e.venue,
    d.name AS district_name,
    COUNT(er.registration_id) AS total_registrations,
    e.max_attendees,
    e.status
FROM events e
LEFT JOIN districts d ON e.district_id = d.district_id
LEFT JOIN event_registrations er ON e.event_id = er.event_id
WHERE e.event_date >= CURDATE() AND e.status IN ('Published', 'Ongoing') AND e.deleted_at IS NULL
GROUP BY e.event_id, e.event_name, e.event_type, e.event_date, e.start_time, e.end_time, 
         e.delivery_mode, e.venue, d.name, e.max_attendees, e.status
ORDER BY e.event_date, e.start_time;

-- ============================================================================
-- TRIGGERS FOR AUTOMATED UPDATES
-- ============================================================================

-- Trigger: Update timestamps on record update
DELIMITER //

CREATE TRIGGER trg_users_update_timestamp
BEFORE UPDATE ON users
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END//

CREATE TRIGGER trg_huffaadh_update_timestamp
BEFORE UPDATE ON huffaadh
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END//

CREATE TRIGGER trg_programs_update_timestamp
BEFORE UPDATE ON programs
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END//

CREATE TRIGGER trg_events_update_timestamp
BEFORE UPDATE ON events
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END//

CREATE TRIGGER trg_donations_update_timestamp
BEFORE UPDATE ON donations
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END//

-- Trigger: Update donor statistics on new donation
CREATE TRIGGER trg_update_donor_stats
AFTER INSERT ON donations
FOR EACH ROW
BEGIN
    UPDATE donors
    SET 
        total_donated = total_donated + NEW.amount,
        donation_count = donation_count + 1,
        last_donation_date = NEW.donation_date,
        first_donation_date = COALESCE(first_donation_date, NEW.donation_date)
    WHERE donor_id = NEW.donor_id;
END//

-- Trigger: Update campaign current amount on donation
CREATE TRIGGER trg_update_campaign_amount
AFTER INSERT ON donations
FOR EACH ROW
BEGIN
    IF NEW.campaign_id IS NOT NULL AND NEW.status = 'Completed' THEN
        UPDATE donation_campaigns
        SET current_amount = current_amount + NEW.amount
        WHERE campaign_id = NEW.campaign_id;
    END IF;
END//

DELIMITER ;

-- ============================================================================
-- INITIAL DATA SEEDING
-- ============================================================================

-- Insert default roles
INSERT INTO roles (role_name, role_code, description, level) VALUES
('Founder', 'FOUNDER', 'Organization founder with full system access', 1000),
('Programs Lead', 'PROG_LEAD', 'Manages all programs and activities', 800),
('Communications Lead', 'COMM_LEAD', 'Manages communications, media, and stories', 700),
('Admin/Finance', 'ADMIN_FIN', 'Administrative and financial management', 750),
('Trainer', 'TRAINER', 'Conducts training sessions and workshops', 500),
('Volunteer', 'VOLUNTEER', 'Community volunteer with limited access', 100),
('Member', 'MEMBER', 'Registered Huffaadh member', 50);

-- Insert default permissions (sample)
INSERT INTO permissions (permission_name, permission_code, resource, action, description) VALUES
('Create Program', 'CREATE_PROGRAM', 'programs', 'create', 'Create new programs'),
('Update Program', 'UPDATE_PROGRAM', 'programs', 'update', 'Update existing programs'),
('Delete Program', 'DELETE_PROGRAM', 'programs', 'delete', 'Delete programs'),
('View Programs', 'VIEW_PROGRAMS', 'programs', 'read', 'View all programs'),
('Create Event', 'CREATE_EVENT', 'events', 'create', 'Create new events'),
('Approve Donation', 'APPROVE_DONATION', 'donations', 'approve', 'Approve and process donations'),
('Manage Users', 'MANAGE_USERS', 'users', 'manage', 'Create, update, and manage users'),
('View Reports', 'VIEW_REPORTS', 'reports', 'read', 'Access system reports and analytics'),
('Manage Huffaadh', 'MANAGE_HUFFAADH', 'huffaadh', 'manage', 'Register and manage Huffaadh members'),
('Publish Story', 'PUBLISH_STORY', 'stories', 'publish', 'Publish stories and testimonials');

-- Insert default program categories
INSERT INTO program_categories (category_name, category_code, description, is_active) VALUES
('Qur\'an Revision', 'QURAN_REV', 'Regular Qur\'an revision sessions and circles', TRUE),
('Skills Training', 'SKILLS_TRAIN', 'Vocational and professional skills development', TRUE),
('Guest Talks', 'GUEST_TALKS', 'Inspirational talks and lectures by guest speakers', TRUE),
('40 Huffaadh Project', 'HUFFAADH_40', 'Flagship 40 Huffaadh project initiative', TRUE),
('Leadership Development', 'LEADERSHIP', 'Leadership and personal development programs', TRUE),
('Community Service', 'COMM_SERVICE', 'Community outreach and service activities', TRUE);

-- Insert system settings
INSERT INTO system_settings (setting_key, setting_value, setting_type, description, is_public) VALUES
('organization_name', 'Huffaadh Connect Uganda', 'String', 'Official organization name', TRUE),
('organization_email', 'info@huffaadhconnect.ug', 'String', 'Primary contact email', TRUE),
('organization_phone', '+256-XXX-XXXXXX', 'String', 'Primary contact phone', TRUE),
('default_currency', 'UGX', 'String', 'Default currency for donations', TRUE),
('timezone', 'Africa/Kampala', 'String', 'System timezone', TRUE),
('membership_fee_annual', '0', 'Number', 'Annual membership fee in UGX', TRUE),
('min_age_requirement', '10', 'Number', 'Minimum age for Huffaadh registration', TRUE),
('max_registration_per_program', '100', 'Number', 'Maximum participants per program', FALSE);

-- ============================================================================
-- END OF SCHEMA
-- ============================================================================
