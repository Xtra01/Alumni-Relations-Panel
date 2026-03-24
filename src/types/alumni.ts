export interface Alumni {
  id: number;
  // PERSONAL
  first_name: string;
  last_name: string;
  full_name: string;
  tc_id: string;
  birth_date: string;
  gender: string;
  marital_status: string;
  photo_url: string;
  
  // ACADEMIC
  faculty: string;
  department: string;
  program: string;
  entry_year: number;
  graduation_year: number;
  gpa: number;
  degree_type: string;
  student_id: string;
  
  // CAREER
  current_employer: string;
  job_title: string;
  career_sector: string;
  career_city: string;
  career_country: string;
  linkedin_url: string;
  career_level: string;
  
  // CONTACT
  personal_email: string;
  university_email: string;
  phone: string;
  mobile: string;
  address: string;
  city: string;
  district: string;
  postal_code: string;
  
  // DONATION
  total_donation_amount: number;
  last_donation_date: string;
  donation_count: number;
  campaigns: string;
  pledge_status: string;
  gift_type: string;
  
  // ENGAGEMENT
  event_attendance_count: number;
  last_event_date: string;
  mentorship_status: string;
  committee_membership: string;
  survey_responses: string;
  engagement_score: number;

  // Add more dynamic fields as needed to reach 200+
  [key: string]: any;
}
