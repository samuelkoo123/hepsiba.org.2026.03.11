export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface MinistryItem {
  title: string;
  description: string;
  details: string;
  icon: string;
}
