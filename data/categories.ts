import { Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'school',
    name: 'School Books',
    nameMarathi: 'शालेय पुस्तके',
    icon: '🏫',
    color: 'bg-blue-700',
    subcategories: ['1ली', '2री', '3री', '4थी', '5वी', '6वी', '7वी', '8वी', '9वी', '10वी', '11वी', '12वी'],
  },
  {
    id: 'competitive',
    name: 'Competitive Exams',
    nameMarathi: 'स्पर्धा परीक्षा',
    icon: '🏆',
    color: 'bg-purple-700',
    subcategories: ['MPSC', 'UPSC', 'Police Bharti', 'ZP Bharti', 'TET', 'CTET'],
  },
  {
    id: 'literature',
    name: 'Marathi Literature',
    nameMarathi: 'मराठी साहित्य',
    icon: '📖',
    color: 'bg-green-700',
    subcategories: ['कादंबरी', 'काव्यसंग्रह', 'नाटक', 'लघुकथा', 'आत्मचरित्र'],
  },
  {
    id: 'science',
    name: 'Science & Technology',
    nameMarathi: 'विज्ञान व तंत्रज्ञान',
    icon: '🔬',
    color: 'bg-teal-700',
    subcategories: ['भौतिकशास्त्र', 'रसायनशास्त्र', 'जीवशास्त्र', 'गणित'],
  },
  {
    id: 'history',
    name: 'History & Culture',
    nameMarathi: 'इतिहास व संस्कृती',
    icon: '🏛️',
    color: 'bg-orange-700',
    subcategories: ['महाराष्ट्र इतिहास', 'भारत इतिहास', 'संत साहित्य', 'मराठा साम्राज्य'],
  },
  {
    id: 'general',
    name: 'General Knowledge',
    nameMarathi: 'सामान्य ज्ञान',
    icon: '💡',
    color: 'bg-cyan-700',
    subcategories: ['चालू घडामोडी', 'भूगोल', 'अर्थशास्त्र', 'राज्यशास्त्र'],
  },
];

export const getCategoryById = (id: string) =>
  categories.find((c) => c.id === id);
