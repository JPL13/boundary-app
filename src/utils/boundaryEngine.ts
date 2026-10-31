import type { AssessmentContext, AssessmentResult } from "../types/boundary";

export class BoundaryEngine {
  /**
   * Prototype heuristic: the person who bears the direct consequence is treated
   * as the task owner. This keyword matching is a starting point, not a verdict.
   */
  public static evaluateTask(context: AssessmentContext): AssessmentResult {
    const { triggerEvent } = context;
    const isChildTask = /child|daughter|son|study|practice|violin|homework|performance|score|grade/i.test(triggerEvent);
    const isSpouseTask = /partner|spouse|husband|wife|communication|argument|marriage/i.test(triggerEvent);

    if (isChildTask) {
      return {
        owner: "CHILD",
        ownershipPercentage: 90,
        systemAction: "DELEGATE_AND_DROP",
        actionableStep: "Return control to the child where appropriate. Clarify your limits, then choose what you can stop managing.",
        mindsetShift: "A difficult performance or setback can be part of learning. Consider whether stepping back would leave room for their own effort.",
      };
    }
    if (isSpouseTask) {
      return {
        owner: "SPOUSE",
        ownershipPercentage: 80,
        systemAction: "SET_BOUNDARY",
        actionableStep: "Name what you need and what you will do if that limit is crossed. Focus on your own response rather than controlling theirs.",
        mindsetShift: "You can’t choose another adult’s behavior. You can decide what you’ll accept and how you’ll respond.",
      };
    }
    return {
      owner: "USER",
      ownershipPercentage: 100,
      systemAction: "TAKE_CONTROL",
      actionableStep: "Identify the next action that is within your control, and take that step before trying to manage anyone else’s response.",
      mindsetShift: "Focus on the part of the situation you can influence directly.",
    };
  }
}
