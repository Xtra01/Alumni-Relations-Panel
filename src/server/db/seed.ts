import { faker } from '@faker-js/faker';
import db, { initDb } from './connection.ts';
import { v4 as uuidv4 } from 'uuid';

async function seed() {
  console.log('🌱 Starting database seeding...');
  initDb();

  // 1. Seed Column Metadata
  const columns = [
    { name: 'first_name', label: 'Ad', group: 'PERSONAL', type: 'TEXT' },
    { name: 'last_name', label: 'Soyad', group: 'PERSONAL', type: 'TEXT' },
    { name: 'full_name', label: 'Ad Soyad', group: 'PERSONAL', type: 'TEXT' },
    { name: 'tc_id', label: 'TC Kimlik No', group: 'PERSONAL', type: 'TEXT' },
    { name: 'birth_date', label: 'Doğum Tarihi', group: 'PERSONAL', type: 'DATE' },
    { name: 'gender', label: 'Cinsiyet', group: 'PERSONAL', type: 'TEXT' },
    { name: 'marital_status', label: 'Medeni Durum', group: 'PERSONAL', type: 'TEXT' },
    { name: 'photo_url', label: 'Fotoğraf URL', group: 'PERSONAL', type: 'TEXT' },
    
    { name: 'faculty', label: 'Fakülte', group: 'ACADEMIC', type: 'TEXT' },
    { name: 'department', label: 'Bölüm', group: 'ACADEMIC', type: 'TEXT' },
    { name: 'program', label: 'Program', group: 'ACADEMIC', type: 'TEXT' },
    { name: 'entry_year', label: 'Giriş Yılı', group: 'ACADEMIC', type: 'INTEGER' },
    { name: 'graduation_year', label: 'Mezuniyet Yılı', group: 'ACADEMIC', type: 'INTEGER' },
    { name: 'gpa', label: 'GPA', group: 'ACADEMIC', type: 'REAL' },
    { name: 'degree_type', label: 'Derece Tipi', group: 'ACADEMIC', type: 'TEXT' },
    { name: 'student_id', label: 'Öğrenci No', group: 'ACADEMIC', type: 'TEXT' },
    
    { name: 'current_employer', label: 'Mevcut İşveren', group: 'CAREER', type: 'TEXT' },
    { name: 'job_title', label: 'Unvan', group: 'CAREER', type: 'TEXT' },
    { name: 'career_sector', label: 'Sektör', group: 'CAREER', type: 'TEXT' },
    { name: 'career_city', label: 'Şehir (İş)', group: 'CAREER', type: 'TEXT' },
    { name: 'career_country', label: 'Ülke (İş)', group: 'CAREER', type: 'TEXT' },
    { name: 'linkedin_url', label: 'LinkedIn URL', group: 'CAREER', type: 'TEXT' },
    { name: 'career_level', label: 'Kariyer Seviyesi', group: 'CAREER', type: 'TEXT' },
    
    { name: 'personal_email', label: 'Kişisel E-posta', group: 'CONTACT', type: 'TEXT' },
    { name: 'university_email', label: 'Üniversite E-posta', group: 'CONTACT', type: 'TEXT' },
    { name: 'phone', label: 'Telefon', group: 'CONTACT', type: 'TEXT' },
    { name: 'mobile', label: 'Mobil', group: 'CONTACT', type: 'TEXT' },
    { name: 'address', label: 'Adres', group: 'CONTACT', type: 'TEXT' },
    { name: 'city', label: 'Şehir', group: 'CONTACT', type: 'TEXT' },
    { name: 'district', label: 'İlçe', group: 'CONTACT', type: 'TEXT' },
    { name: 'postal_code', label: 'Posta Kodu', group: 'CONTACT', type: 'TEXT' },
    
    { name: 'total_donation_amount', label: 'Toplam Bağış', group: 'DONATION', type: 'REAL' },
    { name: 'last_donation_date', label: 'Son Bağış Tarihi', group: 'DONATION', type: 'DATE' },
    { name: 'donation_count', label: 'Bağış Sayısı', group: 'DONATION', type: 'INTEGER' },
    { name: 'campaigns', label: 'Kampanyalar', group: 'DONATION', type: 'TEXT' },
    { name: 'pledge_status', label: 'Taahhüt Durumu', group: 'DONATION', type: 'TEXT' },
    { name: 'gift_type', label: 'Hediye Tipi', group: 'DONATION', type: 'TEXT' },
    
    { name: 'event_attendance_count', label: 'Etkinlik Katılımı', group: 'ENGAGEMENT', type: 'INTEGER' },
    { name: 'last_event_date', label: 'Son Etkinlik Tarihi', group: 'ENGAGEMENT', type: 'DATE' },
    { name: 'mentorship_status', label: 'Mentorluk Durumu', group: 'ENGAGEMENT', type: 'TEXT' },
    { name: 'committee_membership', label: 'Komite Üyeliği', group: 'ENGAGEMENT', type: 'TEXT' },
    { name: 'survey_responses', label: 'Anket Yanıtları', group: 'ENGAGEMENT', type: 'TEXT' },
    { name: 'engagement_score', label: 'Etkileşim Skoru', group: 'ENGAGEMENT', type: 'REAL' },
  ];

  const insertMeta = db.prepare('INSERT OR REPLACE INTO column_metadata (column_name, display_label, "group", data_type) VALUES (?, ?, ?, ?)');
  columns.forEach(col => insertMeta.run(col.name, col.label, col.group, col.type));

  // Add 150+ dummy columns to metadata
  for (let i = 1; i <= 150; i++) {
    insertMeta.run(`attr_${i}`, `Ek Özellik ${i}`, 'PERSONAL', 'TEXT');
  }

  // 2. Seed Alumni Records (24,000)
  const faculties = ['Mühendislik', 'İktisadi ve İdari Bilimler', 'Fen', 'İnsani Bilimler ve Edebiyat', 'Hukuk', 'Tıp'];
  const departments = ['Bilgisayar Mühendisliği', 'Endüstri Mühendisliği', 'Ekonomi', 'İşletme', 'Psikoloji', 'Uluslararası İlişkiler'];
  const sectors = ['Teknoloji', 'Finans', 'Sağlık', 'Eğitim', 'Üretim', 'Enerji'];
  const careerLevels = ['Junior', 'Mid', 'Senior', 'Director', 'VP', 'C-Level'];

  const insertAlumni = db.prepare(`
    INSERT INTO alumni (
      first_name, last_name, full_name, tc_id, birth_date, gender, marital_status, photo_url,
      faculty, department, program, entry_year, graduation_year, gpa, degree_type, student_id,
      current_employer, job_title, career_sector, career_city, career_country, linkedin_url, career_level,
      personal_email, university_email, phone, mobile, address, city, district, postal_code,
      total_donation_amount, last_donation_date, donation_count, campaigns, pledge_status, gift_type,
      event_attendance_count, last_event_date, mentorship_status, committee_membership, survey_responses, engagement_score
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?
    )
  `);

  const batchSize = 1000;
  const totalRecords = 24000;

  for (let i = 0; i < totalRecords; i += batchSize) {
    const transaction = db.transaction((count) => {
      for (let j = 0; j < count; j++) {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        const fullName = `${firstName} ${lastName}`;
        const graduationYear = faker.number.int({ min: 1995, max: 2024 });
        const entryYear = graduationYear - 4;

        insertAlumni.run(
          firstName, lastName, fullName, faker.string.numeric(11), faker.date.birthdate().toISOString().split('T')[0], faker.helpers.arrayElement(['Erkek', 'Kadın']), faker.helpers.arrayElement(['Bekar', 'Evli']), faker.image.avatar(),
          faker.helpers.arrayElement(faculties), faker.helpers.arrayElement(departments), 'Lisans', entryYear, graduationYear, parseFloat(faker.number.float({ min: 2.0, max: 4.0 }).toFixed(2)), 'B.S.', faker.string.numeric(8),
          faker.company.name(), faker.person.jobTitle(), faker.helpers.arrayElement(sectors), faker.location.city(), faker.location.country(), faker.internet.url(), faker.helpers.arrayElement(careerLevels),
          faker.internet.email(), faker.internet.email(), faker.phone.number(), faker.phone.number(), faker.location.streetAddress(), faker.location.city(), faker.location.county(), faker.location.zipCode(),
          faker.number.float({ min: 0, max: 50000 }), faker.date.past().toISOString().split('T')[0], faker.number.int({ min: 0, max: 20 }), 'Yıllık Bağış', 'Aktif', 'Nakit',
          faker.number.int({ min: 0, max: 50 }), faker.date.past().toISOString().split('T')[0], faker.helpers.arrayElement(['Available', 'Busy', 'Not Interested']), 'Mezunlar Derneği', 'Tamamlandı', faker.number.float({ min: 0, max: 100 })
        );
      }
    });
    transaction(Math.min(batchSize, totalRecords - i));
    console.log(`✅ Seeded ${i + Math.min(batchSize, totalRecords - i)} records...`);
  }

  // 3. Seed Saved Views
  const insertView = db.prepare('INSERT INTO saved_views (id, name, view_json) VALUES (?, ?, ?)');
  
  const views = [
    {
      id: uuidv4(),
      name: 'Bağış Yapmayanlar (Son 2 Yıl)',
      json: JSON.stringify({
        filters: {
          id: uuidv4(),
          logic: 'AND',
          rules: [
            { id: uuidv4(), field: 'city', operator: 'equals', value: 'Istanbul' },
            { 
              id: uuidv4(), 
              field: 'id', 
              operator: 'except', 
              value: {
                id: uuidv4(),
                logic: 'AND',
                rules: [{ id: uuidv4(), field: 'last_donation_date', operator: 'greater_than', value: '2024-01-01' }]
              }
            }
          ]
        },
        visibleColumns: ['full_name', 'graduation_year', 'city', 'total_donation_amount', 'last_donation_date'],
        columnOrder: ['full_name', 'graduation_year', 'city', 'total_donation_amount', 'last_donation_date'],
        pinnedColumns: { left: ['full_name'], right: [] },
        sortColumn: 'last_donation_date',
        sortDirection: 'DESC',
        pageSize: 50
      })
    },
    {
      id: uuidv4(),
      name: 'Aktif Mezunlar',
      json: JSON.stringify({
        filters: {
          id: uuidv4(),
          logic: 'AND',
          rules: [
            { id: uuidv4(), field: 'graduation_year', operator: 'less_than', value: 2025 },
            { id: uuidv4(), field: 'personal_email', operator: 'is_not_null', value: null }
          ]
        },
        visibleColumns: ['full_name', 'graduation_year', 'department', 'personal_email'],
        columnOrder: ['full_name', 'graduation_year', 'department', 'personal_email'],
        pinnedColumns: { left: ['full_name'], right: [] },
        sortColumn: 'graduation_year',
        sortDirection: 'DESC',
        pageSize: 50
      })
    },
    {
      id: uuidv4(),
      name: 'Mentor Adayları',
      json: JSON.stringify({
        filters: {
          id: uuidv4(),
          logic: 'AND',
          rules: [
            { id: uuidv4(), field: 'career_level', operator: 'in_set', value: ['Senior', 'Director', 'VP', 'C-Level'] },
            { id: uuidv4(), field: 'mentorship_status', operator: 'equals', value: 'Available' }
          ]
        },
        visibleColumns: ['full_name', 'job_title', 'current_employer', 'career_level', 'mentorship_status'],
        columnOrder: ['full_name', 'job_title', 'current_employer', 'career_level', 'mentorship_status'],
        pinnedColumns: { left: ['full_name'], right: [] },
        sortColumn: 'career_level',
        sortDirection: 'ASC',
        pageSize: 50
      })
    }
  ];

  views.forEach(v => insertView.run(v.id, v.name, v.json));

  console.log('✨ Seeding complete!');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  seed().catch(console.error);
}

export { seed };
