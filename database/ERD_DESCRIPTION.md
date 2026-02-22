# Huffaadh Connect Uganda (HCU) - Entity Relationship Diagram

## Database Overview

This enterprise-grade relational database schema supports the complete operations of Huffaadh Connect Uganda, a national Islamic initiative managing Huffaadh (people who have memorized the Qur'an), programs, events, donations, partnerships, and training activities across multiple districts in Uganda.

---

## Core Design Principles

1. **Full Normalization**: All tables are normalized to 3NF to eliminate redundancy
2. **Referential Integrity**: Comprehensive foreign key constraints with appropriate cascade rules
3. **Audit Trail**: Timestamps (created_at, updated_at, deleted_at) on all major tables
4. **Soft Deletes**: Support for soft deletion using deleted_at for data recovery
5. **Scalability**: Indexed columns for performance at enterprise scale
6. **Role-Based Access Control (RBAC)**: Granular permissions system
7. **Multi-District Support**: Full geographic distribution across Uganda

---

## Entity Categories

### 1. CORE ENTITIES

#### Districts (districts)
- **Purpose**: Manages geographical regions and local chapters across Uganda
- **Key Relationships**:
  - One-to-Many → Huffaadh (each district has multiple members)
  - One-to-Many → Users (district coordinators)
  - One-to-Many → Programs (district-specific programs)
  - One-to-Many → Events (district events)
  - One-to-Many → Partners (district partnerships)
  - One-to-Many → Volunteers (district volunteers)
- **Business Rules**:
  - Each district must have a unique code (e.g., UGA-KLA for Kampala)
  - Districts organized by regions (Central, Eastern, Northern, Western)
  - Soft delete enabled to maintain historical data

#### Roles (roles)
- **Purpose**: Defines system-wide user roles for RBAC
- **Key Roles**:
  - Founder (level 1000): Full system access
  - Programs Lead (level 800): Program management
  - Communications Lead (level 700): Media and stories
  - Admin/Finance (level 750): Administrative operations
  - Trainer (level 500): Training delivery
  - Volunteer (level 100): Limited access
  - Member (level 50): Basic Huffaadh access
- **Key Relationships**:
  - Many-to-Many → Permissions (via role_permissions)
  - One-to-Many → Users

#### Permissions (permissions)
- **Purpose**: Granular action-based permissions
- **Structure**: Resource + Action (e.g., events + create = CREATE_EVENT)
- **Common Actions**: create, read, update, delete, approve, publish, manage
- **Resources**: huffaadh, programs, events, donations, users, stories, etc.

#### Role Permissions (role_permissions)
- **Purpose**: Junction table mapping roles to permissions
- **Relationship**: Many-to-Many between Roles and Permissions
- **Business Rules**: Unique constraint on (role_id, permission_id)

#### Users (users)
- **Purpose**: System users with authentication and authorization
- **Key Features**:
  - Username and email-based authentication
  - Password hashing (bcrypt/argon2 recommended)
  - Email and phone verification flags
  - Last login tracking
  - Profile images
- **Key Relationships**:
  - Many-to-One → Roles
  - Many-to-One → Districts (user's assigned district)
  - One-to-One → Huffaadh (if user is also a Huffaadh member)
- **Security Features**:
  - Password change tracking
  - Account activation/deactivation
  - Soft delete for audit retention

#### Huffaadh (huffaadh)
- **Purpose**: Central registry of all Huffaadh members
- **Key Features**:
  - Unique registration numbers
  - Complete personal information
  - Qur'an memorization credentials
  - Education and occupation data
  - Emergency contacts
  - Membership status tracking
  - Tajweed proficiency levels
- **Key Relationships**:
  - Many-to-One → Districts (home district)
  - One-to-One → Users (optional system account)
  - Many-to-One → Users (verified_by for verification)
  - Many-to-Many → Programs (via huffaadh_programs)
  - Many-to-Many → Events (via event_registrations)
  - One-to-Many → Achievements
  - One-to-Many → Stories (author)
- **Business Rules**:
  - Registration number must be unique
  - Must be at least minimum age (from system_settings)
  - Membership can be Active, Inactive, Suspended, or Alumni
  - Verification workflow supported

---

### 2. PROGRAMS & ACTIVITIES

#### Program Categories (program_categories)
- **Purpose**: Classification system for programs
- **Examples**:
  - Qur'an Revision (QURAN_REV)
  - Skills Training (SKILLS_TRAIN)
  - Guest Talks (GUEST_TALKS)
  - 40 Huffaadh Project (HUFFAADH_40)
  - Leadership Development (LEADERSHIP)
- **Features**: Icon URLs and color codes for UI presentation

#### Programs (programs)
- **Purpose**: Main programs and activities offered to Huffaadh
- **Program Types**:
  - Recurring: Regular scheduled programs
  - One-time: Single occurrence programs
  - Continuous: Ongoing with no fixed end
- **Key Features**:
  - Participant capacity management (min/max)
  - Duration tracking (weeks)
  - Budget and funding source
  - Registration deadline management
  - Multi-mode delivery (Online, Offline, Hybrid)
- **Key Relationships**:
  - Many-to-One → Program Categories
  - Many-to-One → Districts (primary location)
  - Many-to-One → Users (coordinator)
  - One-to-Many → Program Sessions
  - Many-to-Many → Huffaadh (via huffaadh_programs)
  - Many-to-Many → Partners (via partner_programs)
  - One-to-Many → Training Materials
- **Status Workflow**: Planning → Active → Completed/Cancelled/On Hold

#### Program Sessions (program_sessions)
- **Purpose**: Individual sessions within a program
- **Key Features**:
  - Sequential session numbering
  - Date, time, and duration tracking
  - Multi-mode delivery (can differ from program default)
  - Meeting links for online sessions
  - Recording and materials URLs
  - Facilitator assignment
- **Key Relationships**:
  - Many-to-One → Programs
  - Many-to-One → Users (facilitator)
  - One-to-Many → Session Attendance
  - One-to-Many → Training Materials

#### Huffaadh Programs (huffaadh_programs)
- **Purpose**: Enrollment junction table (Huffaadh ↔ Programs)
- **Key Features**:
  - Enrollment and completion tracking
  - Performance metrics (attendance %, participation score, final score)
  - Certificate generation and tracking
  - Status workflow: Enrolled → Completed/Dropped/Expelled
  - Completion status: Passed/Failed/Incomplete
- **Business Rules**:
  - Unique enrollment per Huffaadh per program
  - Attendance percentage calculated from session_attendance
  - Certificates issued only for completed programs

#### Session Attendance (session_attendance)
- **Purpose**: Tracks attendance for each program session
- **Attendance Statuses**: Present, Absent, Late, Excused
- **Key Features**:
  - Check-in and check-out timestamps
  - Notes for absences or issues
  - Recorded by specific user (accountability)
- **Key Relationships**:
  - Many-to-One → Program Sessions
  - Many-to-One → Huffaadh
  - Many-to-One → Users (recorded_by)
- **Business Rules**: Unique attendance record per session per Huffaadh

---

### 3. EVENTS MANAGEMENT

#### Events (events)
- **Purpose**: Public events, webinars, workshops, conferences
- **Event Types**: Webinar, Workshop, Conference, Seminar, Fundraiser, Social, Other
- **Key Features**:
  - Registration management (capacity, fees, deadlines)
  - Multi-mode delivery (Online, Offline, Hybrid)
  - Meeting links for virtual events
  - Venue capacity tracking
  - Banner images and posters
  - Recording and photo galleries
  - Public/private visibility
  - Featured events for homepage
- **Key Relationships**:
  - Many-to-One → Districts (primary location)
  - Many-to-One → Users (organizer)
  - One-to-Many → Event Registrations
  - One-to-Many → Event Speakers
  - Many-to-Many → Partners (via partner_programs)
  - One-to-Many → Stories (event coverage)
- **Status Workflow**: Draft → Published → Ongoing → Completed/Cancelled

#### Event Registrations (event_registrations)
- **Purpose**: Junction table for event attendees (Huffaadh + guests)
- **Key Features**:
  - Supports both Huffaadh members and external guests
  - Registration status: Registered → Confirmed → Attended/Cancelled/Waitlisted
  - Payment tracking (for paid events)
  - Check-in timestamps
- **Business Rules**:
  - Either huffaadh_id OR guest information must be provided
  - Payment status tracked if registration_fee > 0
  - Attendance marked via check_in_time

#### Event Speakers (event_speakers)
- **Purpose**: Manages speakers and facilitators for events
- **Key Features**:
  - Complete speaker profiles with bios and photos
  - Topic and presentation order
  - Contact information
- **Key Relationships**: Many-to-One → Events

---

### 4. DONATIONS & FUNDRAISING

#### Donors (donors)
- **Purpose**: Registry of all donors (individuals and organizations)
- **Donor Types**: Individual, Organization, Foundation, Corporate
- **Key Features**:
  - Separate fields for individual vs organization details
  - Contact preferences and newsletter subscription
  - Anonymity support
  - Tax ID for organizations
  - Automated statistics (total donated, donation count, dates)
  - Donor recognition levels (Bronze, Silver, Gold, Platinum, Diamond)
- **Key Relationships**: One-to-Many → Donations
- **Business Rules**: Statistics automatically updated via triggers

#### Donation Campaigns (donation_campaigns)
- **Purpose**: Specific fundraising campaigns and appeals
- **Key Features**:
  - Goal amount and current amount tracking
  - Campaign duration (start/end dates)
  - Purpose and beneficiary description
  - Featured campaigns for homepage
  - Banner images and videos
- **Key Relationships**: One-to-Many → Donations
- **Status Workflow**: Draft → Active → Completed/Cancelled
- **Business Rules**: Current amount updated automatically via triggers

#### Donations (donations)
- **Purpose**: Individual donation transactions
- **Key Features**:
  - Multi-currency support (default UGX)
  - Multiple payment methods (Cash, Mobile Money, Bank Transfer, etc.)
  - Transaction reference tracking
  - Receipt generation and management
  - Recurring donation support
  - Acknowledgment tracking
- **Key Relationships**:
  - Many-to-One → Donors (required)
  - Many-to-One → Donation Campaigns (optional)
  - Many-to-One → Users (recorded_by)
- **Status Workflow**: Pending → Completed/Failed/Refunded
- **Business Rules**:
  - Unique receipt numbers
  - Donor statistics updated on insert via triggers
  - Campaign amounts updated for completed donations

---

### 5. PARTNERSHIPS

#### Partners (partners)
- **Purpose**: Registry of schools, mosques, NGOs, sponsors, government agencies
- **Partner Types**: School, Mosque, NGO, Corporate, Government, Foundation, Other
- **Partnership Types**: Financial, In-Kind, Technical, Strategic, Advocacy
- **Key Features**:
  - Primary contact information
  - Legal documentation (registration number, tax ID)
  - MOU/agreement tracking with document storage
  - Social media links
  - Logo URLs for marketing
- **Key Relationships**:
  - Many-to-One → Districts
  - Many-to-Many → Programs (via partner_programs)
  - Many-to-Many → Events (via partner_programs)
- **Partnership Status**: Prospective → Active → Inactive/Terminated

#### Partner Programs (partner_programs)
- **Purpose**: Junction table linking partners to programs or events
- **Contribution Types**: Financial, In-Kind, Technical, Venue, Marketing, Other
- **Key Features**:
  - Financial contribution amount tracking
  - Contribution description
  - Duration of partnership
  - Status tracking: Proposed → Confirmed → Completed/Cancelled
- **Business Rules**:
  - Must link to either program_id OR event_id (not both)
  - Check constraint enforces this rule

---

### 6. TRAINING & MATERIALS

#### Training Materials (training_materials)
- **Purpose**: Educational resources repository
- **Material Types**: Document, Video, Audio, Presentation, Worksheet, Quiz, Other
- **Key Features**:
  - File metadata (size, format)
  - Categorization and tagging
  - Difficulty levels (Beginner, Intermediate, Advanced)
  - Access control (public vs enrollment-required)
  - Usage statistics (downloads, views)
- **Key Relationships**:
  - Many-to-One → Programs (optional)
  - Many-to-One → Program Sessions (optional)
  - Many-to-One → Users (uploaded_by)
- **Business Rules**: Can be associated with program, session, or standalone

#### Achievements (achievements)
- **Purpose**: Tracks certifications, badges, awards, and milestones
- **Achievement Types**: Certificate, Badge, Award, Recognition, Milestone
- **Key Features**:
  - Certificate number and URL
  - Badge icons for gamification
  - Association with programs or events
  - Verification by authorized users
- **Key Relationships**:
  - Many-to-One → Huffaadh (required)
  - Many-to-One → Programs (optional)
  - Many-to-One → Events (optional)
  - Many-to-One → Users (issued_by)

---

### 7. MEDIA & STORIES

#### Stories (stories)
- **Purpose**: Success stories, testimonials, news, and updates
- **Story Types**: Testimonial, Success Story, Impact Story, News, Update
- **Key Features**:
  - Rich text content with excerpts
  - Author attribution (Huffaadh or staff)
  - Media galleries (images, videos)
  - Association with programs, events, or districts
  - Engagement metrics (views, likes, shares)
  - Featured stories for homepage
- **Key Relationships**:
  - Many-to-One → Huffaadh (optional author)
  - Many-to-One → Programs (optional)
  - Many-to-One → Events (optional)
  - Many-to-One → Districts (optional)
  - Many-to-One → Users (created_by)
- **Publishing Workflow**: Draft → Published → Archived

#### Media Library (media_library)
- **Purpose**: Central repository for all media assets
- **Media Types**: Image, Video, Audio, Document, Other
- **Key Features**:
  - File metadata (size, format, MIME type, dimensions)
  - Thumbnail generation for images/videos
  - Duration tracking for audio/video
  - Flexible entity association (polymorphic)
  - Copyright and licensing information
  - Usage statistics
  - Categorization and tagging
- **Business Rules**:
  - Entity association via entity_type + entity_id pattern
  - Supports linking to any entity (events, programs, stories, huffaadh, etc.)

---

### 8. VOLUNTEERS & STAFF

#### Volunteers (volunteers)
- **Purpose**: Community volunteers assisting with activities
- **Key Features**:
  - Can link to existing Huffaadh or be standalone
  - Skills and availability tracking
  - Performance metrics (hours contributed, tasks completed)
  - District assignment
  - Status tracking: Active, Inactive, On Leave
- **Key Relationships**:
  - Many-to-One → Huffaadh (optional)
  - Many-to-One → Users (optional)
  - Many-to-One → Districts
  - One-to-Many → Volunteer Assignments

#### Volunteer Assignments (volunteer_assignments)
- **Purpose**: Assigns volunteers to programs, events, or general tasks
- **Assignment Types**: Program, Event, General Task
- **Key Features**:
  - Time allocation and tracking (hours allocated vs completed)
  - Task descriptions
  - Status workflow: Assigned → In Progress → Completed/Cancelled
- **Key Relationships**:
  - Many-to-One → Volunteers
  - Many-to-One → Programs (optional)
  - Many-to-One → Events (optional)
  - Many-to-One → Users (assigned_by)

---

### 9. AUDIT & LOGGING

#### Audit Logs (audit_logs)
- **Purpose**: Comprehensive audit trail for compliance and security
- **Key Features**:
  - Actor tracking (user, IP address, user agent)
  - Action tracking (CREATE, UPDATE, DELETE, LOGIN, LOGOUT, etc.)
  - Entity tracking (what was changed)
  - Change tracking (old values, new values in JSON)
  - Severity levels (Low, Medium, High, Critical)
  - Result tracking (Success, Failure, Partial)
  - Session and request ID correlation
- **Business Rules**:
  - Immutable (no updates or deletes)
  - Indexed for fast querying and reporting
  - Retention policy managed separately

#### Notifications (notifications)
- **Purpose**: User notifications for system events
- **Notification Types**: Info, Success, Warning, Error, Alert
- **Key Features**:
  - Action URLs for click-through
  - Entity association (polymorphic)
  - Read/unread tracking
  - Multi-channel delivery (In-App, Email, SMS, Push)
  - Expiration support
- **Key Relationships**: Many-to-One → Users

---

### 10. SYSTEM CONFIGURATION

#### System Settings (system_settings)
- **Purpose**: Application-wide configuration parameters
- **Setting Types**: String, Number, Boolean, JSON, Date
- **Key Features**:
  - Public vs private settings
  - Editable flag for protection
  - Update tracking
- **Sample Settings**:
  - organization_name, organization_email, organization_phone
  - default_currency, timezone
  - membership_fee_annual
  - min_age_requirement
  - max_registration_per_program

---

## Key Relationships Summary

### Many-to-Many Relationships
1. **Huffaadh ↔ Programs** (via huffaadh_programs)
   - Tracks enrollment, completion, and performance
2. **Huffaadh ↔ Events** (via event_registrations)
   - Tracks event attendance and registration
3. **Roles ↔ Permissions** (via role_permissions)
   - Implements RBAC system
4. **Partners ↔ Programs/Events** (via partner_programs)
   - Tracks partnership contributions

### One-to-Many Relationships
- Districts → Huffaadh, Users, Programs, Events, Volunteers
- Programs → Program Sessions, Enrollments, Materials
- Events → Registrations, Speakers
- Donors → Donations
- Donation Campaigns → Donations
- Users → Audit Logs, Notifications

### One-to-One Relationships
- Users ↔ Huffaadh (optional system account linkage)

---

## Indexing Strategy

### Primary Indexes
- All primary keys (BIGSERIAL) are automatically indexed
- Unique constraints create implicit indexes

### Foreign Key Indexes
All foreign keys are indexed for join performance:
- `district_id`, `role_id`, `user_id`, `huffaadh_id`
- `program_id`, `event_id`, `session_id`
- `donor_id`, `campaign_id`, `partner_id`

### Query Optimization Indexes
- Status fields: `membership_status`, `enrollment_status`, `status`
- Date fields: `event_date`, `donation_date`, `created_at`
- Email/Phone: `email`, `phone` (for lookups)
- Composite indexes for common queries

### Full-Text Search Candidates
Consider adding full-text indexes on:
- `stories.content`
- `huffaadh.bio`
- `programs.description`

---

## Data Integrity Features

### Foreign Key Constraints
- **RESTRICT**: Prevents deletion if referenced (critical data)
  - roles, districts (in huffaadh), donors (in donations)
- **CASCADE**: Automatically deletes child records
  - program_sessions when program deleted
  - event_registrations when event deleted
  - role_permissions when role/permission deleted
- **SET NULL**: Sets reference to NULL on parent deletion
  - user_id fields (preserves data after user deletion)

### Check Constraints
- `partner_programs`: Ensures link to either program OR event, not both
- ENUM fields: Enforces valid status/type values

### Unique Constraints
- Composite uniques prevent duplicate enrollments/registrations
- Business key constraints (registration_number, receipt_number, etc.)

---

## Triggers and Automation

### Update Timestamps
- Automatic `updated_at` timestamp on all major tables
- Triggered before each UPDATE operation

### Donor Statistics
- `total_donated`, `donation_count`, `first_donation_date`, `last_donation_date`
- Automatically updated on new donations

### Campaign Progress
- `current_amount` in `donation_campaigns`
- Automatically updated when donations completed

---

## Views for Reporting

### vw_active_huffaadh
- Active Huffaadh with district information and calculated age
- Used for membership reports and dashboards

### vw_program_enrollments
- Program enrollment statistics and performance metrics
- Used for program effectiveness reporting

### vw_donation_summary
- Campaign-wise donation summary with donor counts
- Used for fundraising dashboards

### vw_upcoming_events
- Upcoming published events with registration counts
- Used for event management and public listings

---

## Scalability Considerations

### Horizontal Scaling
- District-based data partitioning possible
- Read replicas for reporting queries
- Separate audit log database for compliance

### Performance Optimization
- Comprehensive indexing on foreign keys and query fields
- Views for common complex queries
- Consider table partitioning for large tables (audit_logs, donations)
- Archival strategy for historical data (soft deletes support this)

### Monitoring Recommendations
- Track slow queries on junction tables (huffaadh_programs, event_registrations)
- Monitor index usage and add/remove as needed
- Set up query performance monitoring
- Regular VACUUM and ANALYZE (PostgreSQL) or OPTIMIZE (MySQL)

---

## Security Recommendations

### Application Layer
1. Implement row-level security based on district_id for multi-tenancy
2. Encrypt sensitive fields (password_hash, tax_id, national_id)
3. Implement audit logging for all CUD operations
4. Rate limiting on authentication endpoints
5. Input validation and SQL injection prevention

### Database Layer
1. Use prepared statements/parameterized queries
2. Principle of least privilege for database users
3. Separate read-only user for reporting
4. Regular backups with encryption
5. Enable query logging for security analysis

### Compliance
1. GDPR-like data privacy (personal data protection)
2. Data retention policies (especially for deleted_at records)
3. Audit log retention (minimum 7 years recommended)
4. Right to be forgotten implementation via soft deletes

---

## Migration Strategy

### Initial Deployment
1. Create schema in development environment
2. Seed with sample data for testing
3. Run performance tests on common queries
4. Deploy to staging for integration testing
5. Production deployment with backup plan

### Future Schema Changes
1. Use migration tools (Flyway, Liquibase, Alembic)
2. Version control all schema changes
3. Test migrations on production-like data volumes
4. Plan for zero-downtime deployments
5. Maintain rollback scripts

---

## Data Volume Estimates (5-Year Projection)

| Table | Year 1 | Year 5 | Notes |
|-------|--------|--------|-------|
| huffaadh | 500 | 5,000 | Primary growth driver |
| users | 50 | 200 | Staff and volunteers |
| programs | 20 | 100 | Recurring + one-time |
| program_sessions | 200 | 2,000 | ~20 sessions per program |
| huffaadh_programs | 1,000 | 15,000 | ~3 programs per Huffaadh/year |
| session_attendance | 10,000 | 200,000 | ~10 sessions per enrollment |
| events | 50 | 500 | ~10 events per month |
| event_registrations | 2,000 | 50,000 | ~40-100 per event |
| donations | 500 | 10,000 | Growing fundraising |
| donors | 200 | 3,000 | Donor base expansion |
| stories | 100 | 1,000 | ~2 stories per week |
| audit_logs | 50,000 | 1,000,000 | All system actions |

**Total Estimated Records (Year 5)**: ~1.5M records across all tables

---

## Technology Recommendations

### Database Engine
- **PostgreSQL 14+**: Recommended for JSON support, advanced indexing, RBAC
- **MySQL 8+**: Alternative with good performance and JSON support
- **SQLite**: Only for development/testing

### ORM/Query Builder
- **Node.js**: Prisma, TypeORM, Sequelize
- **Python**: SQLAlchemy, Django ORM
- **PHP**: Laravel Eloquent, Doctrine

### Backup Strategy
- Daily full backups
- Hourly transaction log backups
- Monthly archival backups
- Test restore procedures quarterly

---

## Conclusion

This schema provides a solid foundation for Huffaadh Connect Uganda's operations with:

✅ **35+ tables** covering all operational needs  
✅ **Complete RBAC** with roles and permissions  
✅ **Multi-district support** for national scale  
✅ **Audit compliance** with comprehensive logging  
✅ **Performance optimization** through strategic indexing  
✅ **Data integrity** via constraints and triggers  
✅ **Scalability** for 5+ year growth projection  
✅ **Flexibility** for future enhancements  

The schema is production-ready and follows enterprise best practices for relational database design.
