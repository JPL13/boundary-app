import type { AssessmentContext, AssessmentResult } from "../types/boundary";

export class BoundaryEngine {
  /**
   * Prototype heuristic: keyword matches suggest who may own the next step.
   * The output is a reflection prompt, not an objective assessment.
   */
  public static evaluateTask(context: AssessmentContext): AssessmentResult {
    const text = `${context.triggerEvent} ${context.primarySubject} ${context.perceivedImpact}`.toLowerCase();

    const isChildTask = /\b(child|children|kid|kids|daughter|son|study|practice|violin|homework|performance|score|grade|school)\b/i.test(text)
      || /(孩子|子女|女儿|儿子|作业|学校|学习|练习|成绩)/.test(text);
    if (isChildTask) {
      return {
        owner: "CHILD",
        ownershipPercentage: 90,
        cpuLoad: 78,
        systemAction: "DELEGATE_AND_DROP",
        actionableStep: "Agree on what support you will provide, then give your child room to do the work and experience the outcome.",
        mindsetShift: "You can support your child without owning their effort or result. Let age-appropriate responsibility stay with them.",
      };
    }

    const isFamilyTask = /\b(family|parents?|mother|father|relatives?|in-laws?|opinion|judgment|criticism|unsolicited advice|wedding pressure|nagging)\b/i.test(text)
      || /(家人|父母|妈妈|母亲|爸爸|父亲|亲戚|岳父|岳母|婆家|建议|批评|婚礼|唠叨)/.test(text);
    if (isFamilyTask) {
      return {
        owner: "FAMILY",
        ownershipPercentage: 95,
        cpuLoad: 85,
        systemAction: "EMOTIONAL_DETACHMENT",
        actionableStep: "State your limit clearly, then change the subject or step away if the conversation continues.",
        mindsetShift: "You can care about family and still decline advice, criticism, or pressure you did not ask for.",
      };
    }

    const isSpouseTask = /\b(partner|spouse|husband|wife|communication|argument|marriage)\b/i.test(text)
      || /(伴侣|配偶|丈夫|妻子|沟通|争吵|婚姻)/.test(text);
    if (isSpouseTask) {
      return {
        owner: "SPOUSE",
        ownershipPercentage: 80,
        cpuLoad: 72,
        systemAction: "SET_BOUNDARY",
        actionableStep: "Name what you need and what you will do if that limit is crossed. Focus on your own response rather than controlling theirs.",
        mindsetShift: "You can’t choose another adult’s behavior. You can decide what you’ll accept and how you’ll respond.",
      };
    }

    const hasDirectWorkSignal = /\b(workplace|office|boss|colleagues?|coworkers?|manager|slack|email|overtime|overwork|weekend shift|working late)\b/i.test(text)
      || /(职场|办公室|老板|同事|经理|加班|过度工作|周末班|工作到很晚|工作邮件)/.test(text);
    const hasWorkProjectDeadline = (/\b(projects?|deadlines?)\b/i.test(text)
      && !/\b(side project|indie saas|my project)\b/i.test(text))
      || /(项目|截止日期|期限)/.test(text);
    if (hasDirectWorkSignal || hasWorkProjectDeadline) {
      return {
        owner: "COLLEAGUE",
        ownershipPercentage: 85,
        cpuLoad: 92,
        systemAction: "SET_BOUNDARY",
        actionableStep: "Set a clear limit around working hours. Complete your responsibilities, then leave project risks and office politics with the people responsible for them.",
        mindsetShift: "A coworker’s choices and workplace politics are outside your control. Focus on the work you agreed to do and the boundary you can keep.",
      };
    }

    const isIndieOrAnxiety = /\b(saas|indie|startup|launch|user|code|revenue|future|macro|economic|job|anxious|anxiety|overthinking)\b/i.test(text)
      || /(创业|上线|用户|代码|收入|未来|经济|工作|焦虑|担心|想太多)/.test(text);
    if (isIndieOrAnxiety) {
      return {
        owner: "USER",
        ownershipPercentage: 100,
        cpuLoad: 65,
        systemAction: "TAKE_CONTROL",
        actionableStep: "Turn the uncertainty into one question you can measure. Ship a small version, gather feedback, and use what you learn to choose the next step.",
        mindsetShift: "You don’t have to solve every possible outcome before you begin. A small test can replace some guesswork with evidence.",
      };
    }

    return {
      owner: "USER",
      ownershipPercentage: 100,
      cpuLoad: 45,
      systemAction: "TAKE_CONTROL",
      actionableStep: "Identify the next action within your control, and take it before trying to manage anyone else’s response.",
      mindsetShift: "Focus on the part of the situation you can influence directly.",
    };
  }
}
