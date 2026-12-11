export const values = [
	{ title: 'Faith', text: 'A living relationship with God and joyful service.', icon: 'cross' },
	{ title: 'Integrity', text: 'Courage to choose what is right, even when unseen.', icon: 'shield' },
	{ title: 'Excellence', text: 'Purposeful effort and a commitment to mastery.', icon: 'star' },
	{ title: 'Compassion', text: 'Seeing each person with dignity and empathy.', icon: 'heart' },
	{ title: 'Service', text: 'Using every gift to bless our wider community.', icon: 'hands' },
	{ title: 'Discipline', text: 'Habits that nurture confidence, focus and peace.', icon: 'clock' }
];

export const staff = [
	['Dr. Ada Okafor','Head of Academics','Mathematics'],['Sr. Mary Eze','Director of Pastoral Care','Ethics'],['Mrs. Kemi Bello','Senior Counselor','Guidance'],['Ms. Teni Adebayo','Head of Sciences','Biology'],['Mr. David Mensah','Arts Coordinator','Literature'],['Mrs. Ruth Adeyemi','Head of Languages','English'],['Mr. Samuel Obi','ICT Coordinator','Computer Science'],['Mrs. Ngozi Ibe','School Administrator','Operations']
].map(([name, role, subject], i) => ({ name, role, subject, image: `/images/staff-${i+1}.svg`, years: `${4+i} years at ABI` }));

export const activities = [
	['Choir','choir'],['Debate Club','debate'],['Science Fair','science'],['Sports Day','sports'],['Drama','drama'],['Cultural Day','culture'],['Coding Club','coding'],['Community Service','service'],['Choir Rehearsal','choir-2']
].map(([caption, slug]) => ({ caption, slug, image: `/images/activity-${slug}.svg` }));

export const testimonials = [
	{ quote: 'ABI taught our daughter that leadership begins with listening and serving others.', name: 'Mrs. Amara Adewale', relation: 'Parent, JSS 3', image:'/images/testimonial-1.svg' },
	{ quote: 'I found a voice here—and the confidence to use it with kindness.', name: 'Chioma N.', relation: 'Alumna, Class of 2021', image:'/images/testimonial-2.svg' },
	{ quote: 'The faculty nurtures integrity as carefully as academic excellence.', name: 'Dr. Halima Yusuf', relation: 'Parent & Alumna', image:'/images/testimonial-3.svg' }
];

export const admissionSteps = [
	['Enquiry','Speak with admissions and receive a clear overview of life at ABI.'],['Application','Complete the form and submit all required documents.'],['Entrance Assessment','Students sit a friendly, age-appropriate assessment.'],['Family Interview','Meet the pastoral team and share your daughter’s aspirations.'],['Offer','Review the offer and confirm your place.'],['Registration','Complete payment and welcome preparations.']
];

export const alumni = [
	['Dr. Zainab Bello','2012','Medical Doctor','A commitment to excellence with compassion.'],['Engr. Adaeze Onuoha','2014','Civil Engineer','Confidence grew from every challenge.'],['Amelia Grant','2013','Barrister','ABI gave me courage and a moral compass.'],['Ijeoma Chukwu','2016','Entrepreneur','Faith taught me to build for people.'],['Rachael Musa','2015','Public Servant','My calling began in a classroom here.'],['Nneka Adeyemi','2017','Research Scientist','Curiosity was always welcomed.']
].map(([name,year,profession,quote],i)=>({name,year,profession,quote,image:`/images/alumna-${i+1}.svg`}));

export const results = [
	{subject:'Mathematics',ca:28,exam:61,total:89,grade:'A',remark:'Excellent'},
	{subject:'English Language',ca:26,exam:57,total:83,grade:'A',remark:'Excellent'},
	{subject:'Christian Religious Studies',ca:30,exam:62,total:92,grade:'A',remark:'Outstanding'},
	{subject:'Physics',ca:24,exam:52,total:76,grade:'B',remark:'Very Good'},
	{subject:'Chemistry',ca:25,exam:55,total:80,grade:'A',remark:'Excellent'},
	{subject:'Biology',ca:27,exam:53,total:80,grade:'A',remark:'Excellent'}
];
