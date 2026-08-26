export interface ShipState {
  id: string;
  name: string;
  status: 'docked' | 'fishing';
  left: string;
  top: string;
  scaleX: number;
  moving: boolean;
  exists: boolean;
  crewPower: number;
  hasNetUpgrade: boolean;
  hasEngineUpgrade: boolean;
  level?: number;
  hook?: number;
  cargo?: number;
  heart?: number;
  durationStr?: string;
  power?: number;
  armor?: number;
  fishTypes?: string[];
  imgEmoji?: string;
  speedLevel?: number;
  capacityLevel?: number;
  defenseLevel?: number;
  transitionDuration?: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  time: string;
  isMe?: boolean;
}

export interface Tribe {
  name: string;
  members: number;
  power: number;
  rank: number;
  joined: boolean;
  level: number;
  donations: number;
}

export interface CrewMember {
  id: string;
  name: string;
  role: string;
  power: number;
  cost: number;
  avatar: string;
  image?: string;
  hired: boolean;
  shipId?: string;
}

export interface Quest {
  id: string;
  title: string;
  target: string;
  progress: number;
  max: number;
  rewardGold: number;
  rewardGems: number;
  completed: boolean;
  claimed: boolean;
}

export interface BattleReport {
  id: string;
  opponentName: string;
  opponentAvatar: string;
  isVictory: boolean;
  goldChange: number;
  gemsChange: number;
  expGained: number;
  time: string;
  log: string[];
}
