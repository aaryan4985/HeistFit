export const categories = [
  { id: 'physique', name: 'Operation Physique', description: 'Transform your body. Lift heavy, run fast.', color: 'text-red-500' },
  { id: 'fuel', name: 'Operation Fuel', description: 'Master your nutrition. Eat clean, stay lean.', color: 'text-green-500' },
  { id: 'freedom', name: 'Operation Freedom', description: 'Financial independence. Save, invest, grow.', color: 'text-yellow-500' },
  { id: 'alpha', name: 'Operation Alpha', description: 'Mental mastery. Knowledge, focus, discipline.', color: 'text-blue-500' },
];

export const initialMissions = [
  {
    id: 'm1',
    title: 'The Great Cut',
    category: 'physique',
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
    phases: [
      {
        id: 'p1',
        title: 'Phase 1: Calorie Deficit',
        completed: false,
        tasks: [
          { id: 't1', title: 'Calculate Maintenance Calories', completed: true },
          { id: 't2', title: 'Meal Prep for 7 Days', completed: false },
        ]
      },
      {
        id: 'p2',
        title: 'Phase 2: Strength Retention',
        completed: false,
        tasks: [
          { id: 't3', title: 'Hit PRs on Big 3', completed: false },
          { id: 't4', title: 'Maintain 2g Protein/kg', completed: false },
        ]
      }
    ]
  },
  {
    id: 'm2',
    title: 'Vault Hack: 10k Savings',
    category: 'freedom',
    deadline: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(), // 90 days
    phases: [
      {
        id: 'p3',
        title: 'Phase 1: Expenditure Analysis',
        completed: true,
        tasks: [
          { id: 't5', title: 'Track Expenses for 30 Days', completed: true },
          { id: 't6', title: 'Cancel 2 Subscriptions', completed: true },
        ]
      },
      {
        id: 'p4',
        title: 'Phase 2: Revenue Generation',
        completed: false,
        tasks: [
          { id: 't7', title: 'Start Side Hustle', completed: false },
          { id: 't8', title: 'Make First $100', completed: false },
        ]
      }
    ]
  }
];

export const getRank = (completionPercentage) => {
  if (completionPercentage < 30) return { name: 'Recruit', tier: 'bronze', icon: '👤' };
  if (completionPercentage < 70) return { name: 'Strategist', tier: 'silver', icon: '🧠' };
  if (completionPercentage < 100) return { name: 'Mastermind', tier: 'gold', icon: '👑' };
  return { name: 'Legend', tier: 'diamond', icon: '💎' };
};
