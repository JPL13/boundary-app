export type TaskOwner =
  | "USER"
  | "CHILD"
  | "SPOUSE"
  | "COLLEAGUE"
  | "FAMILY"
  | "OTHER"
  | "UNKNOWN";

export interface AssessmentContext {
  triggerEvent: string;
  perceivedImpact: string;
  primarySubject: string;
}

export interface AssessmentResult {
  owner: TaskOwner;
  ownershipPercentage: number;
  cpuLoad: number;
  actionableStep: string;
  mindsetShift: string;
  systemAction:
    | "DELEGATE_AND_DROP"
    | "TAKE_CONTROL"
    | "SET_BOUNDARY"
    | "EMOTIONAL_DETACHMENT";
}
