-- Alumni Table
CREATE TABLE IF NOT EXISTS alumni (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    -- PERSONAL
    first_name TEXT,
    last_name TEXT,
    full_name TEXT,
    tc_id TEXT,
    birth_date DATE,
    gender TEXT,
    marital_status TEXT,
    photo_url TEXT,
    
    -- ACADEMIC
    faculty TEXT,
    department TEXT,
    program TEXT,
    entry_year INTEGER,
    graduation_year INTEGER,
    gpa REAL,
    degree_type TEXT,
    student_id TEXT,
    
    -- CAREER
    current_employer TEXT,
    job_title TEXT,
    career_sector TEXT,
    career_city TEXT,
    career_country TEXT,
    linkedin_url TEXT,
    career_level TEXT,
    
    -- CONTACT
    personal_email TEXT,
    university_email TEXT,
    phone TEXT,
    mobile TEXT,
    address TEXT,
    city TEXT,
    district TEXT,
    postal_code TEXT,
    
    -- DONATION
    total_donation_amount REAL DEFAULT 0,
    last_donation_date DATE,
    donation_count INTEGER DEFAULT 0,
    campaigns TEXT,
    pledge_status TEXT,
    gift_type TEXT,
    
    -- ENGAGEMENT
    event_attendance_count INTEGER DEFAULT 0,
    last_event_date DATE,
    mentorship_status TEXT,
    committee_membership TEXT,
    survey_responses TEXT,
    engagement_score REAL DEFAULT 0,

    -- Additional 150+ columns for data richness
    attr_1 TEXT, attr_2 TEXT, attr_3 TEXT, attr_4 TEXT, attr_5 TEXT,
    attr_6 TEXT, attr_7 TEXT, attr_8 TEXT, attr_9 TEXT, attr_10 TEXT,
    attr_11 TEXT, attr_12 TEXT, attr_13 TEXT, attr_14 TEXT, attr_15 TEXT,
    attr_16 TEXT, attr_17 TEXT, attr_18 TEXT, attr_19 TEXT, attr_20 TEXT,
    attr_21 TEXT, attr_22 TEXT, attr_23 TEXT, attr_24 TEXT, attr_25 TEXT,
    attr_26 TEXT, attr_27 TEXT, attr_28 TEXT, attr_29 TEXT, attr_30 TEXT,
    attr_31 TEXT, attr_32 TEXT, attr_33 TEXT, attr_34 TEXT, attr_35 TEXT,
    attr_36 TEXT, attr_37 TEXT, attr_38 TEXT, attr_39 TEXT, attr_40 TEXT,
    attr_41 TEXT, attr_42 TEXT, attr_43 TEXT, attr_44 TEXT, attr_45 TEXT,
    attr_46 TEXT, attr_47 TEXT, attr_48 TEXT, attr_49 TEXT, attr_50 TEXT,
    attr_51 TEXT, attr_52 TEXT, attr_53 TEXT, attr_54 TEXT, attr_55 TEXT,
    attr_56 TEXT, attr_57 TEXT, attr_58 TEXT, attr_59 TEXT, attr_60 TEXT,
    attr_61 TEXT, attr_62 TEXT, attr_63 TEXT, attr_64 TEXT, attr_65 TEXT,
    attr_66 TEXT, attr_67 TEXT, attr_68 TEXT, attr_69 TEXT, attr_70 TEXT,
    attr_71 TEXT, attr_72 TEXT, attr_73 TEXT, attr_74 TEXT, attr_75 TEXT,
    attr_76 TEXT, attr_77 TEXT, attr_78 TEXT, attr_79 TEXT, attr_80 TEXT,
    attr_81 TEXT, attr_82 TEXT, attr_83 TEXT, attr_84 TEXT, attr_85 TEXT,
    attr_86 TEXT, attr_87 TEXT, attr_88 TEXT, attr_89 TEXT, attr_90 TEXT,
    attr_91 TEXT, attr_92 TEXT, attr_93 TEXT, attr_94 TEXT, attr_95 TEXT,
    attr_96 TEXT, attr_97 TEXT, attr_98 TEXT, attr_99 TEXT, attr_100 TEXT,
    attr_101 TEXT, attr_102 TEXT, attr_103 TEXT, attr_104 TEXT, attr_105 TEXT,
    attr_106 TEXT, attr_107 TEXT, attr_108 TEXT, attr_109 TEXT, attr_110 TEXT,
    attr_111 TEXT, attr_112 TEXT, attr_113 TEXT, attr_114 TEXT, attr_115 TEXT,
    attr_116 TEXT, attr_117 TEXT, attr_118 TEXT, attr_119 TEXT, attr_120 TEXT,
    attr_121 TEXT, attr_122 TEXT, attr_123 TEXT, attr_124 TEXT, attr_125 TEXT,
    attr_126 TEXT, attr_127 TEXT, attr_128 TEXT, attr_129 TEXT, attr_130 TEXT,
    attr_131 TEXT, attr_132 TEXT, attr_133 TEXT, attr_134 TEXT, attr_135 TEXT,
    attr_136 TEXT, attr_137 TEXT, attr_138 TEXT, attr_139 TEXT, attr_140 TEXT,
    attr_141 TEXT, attr_142 TEXT, attr_143 TEXT, attr_144 TEXT, attr_145 TEXT,
    attr_146 TEXT, attr_147 TEXT, attr_148 TEXT, attr_149 TEXT, attr_150 TEXT
);

-- Column Metadata Table
CREATE TABLE IF NOT EXISTS column_metadata (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    column_name TEXT UNIQUE,
    display_label TEXT,
    "group" TEXT,
    data_type TEXT,
    is_filterable INTEGER DEFAULT 1,
    is_exportable INTEGER DEFAULT 1
);

-- Saved Views Table
CREATE TABLE IF NOT EXISTS saved_views (
    id TEXT PRIMARY KEY,
    name TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    view_json TEXT
);
