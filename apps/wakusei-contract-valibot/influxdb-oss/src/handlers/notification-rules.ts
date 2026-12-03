import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotificationRules = os.getNotificationRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificationRules = os.postNotificationRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationRulesRuleID = os.getNotificationRulesRuleID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putNotificationRulesRuleID = os.putNotificationRulesRuleID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNotificationRulesRuleID = os.deleteNotificationRulesRuleID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchNotificationRulesRuleID = os.patchNotificationRulesRuleID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationRulesRuleIDLabels = os.getNotificationRulesRuleIDLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNotificationRulesRuleIDLabels = os.postNotificationRulesRuleIDLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNotificationRulesRuleIDLabelsLabelID =
  os.deleteNotificationRulesRuleIDLabelsLabelID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationRulesRuleIDQuery = os.getNotificationRulesRuleIDQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
