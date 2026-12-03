import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBusinessRulesApplyRules = os.postBusinessRulesApplyRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBusinessRulesBusinessRuleIdDeleteDraft =
  os.postBusinessRulesBusinessRuleIdDeleteDraft.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessRulesBusinessRuleIdRelease =
  os.postBusinessRulesBusinessRuleIdRelease.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessRulesBusinessRuleIdActivate =
  os.postBusinessRulesBusinessRuleIdActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBusinessRulesBusinessRuleIdDraft = os.getBusinessRulesBusinessRuleIdDraft.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBusinessRulesBusinessRuleIdDraft = os.postBusinessRulesBusinessRuleIdDraft.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBusinessRulesBusinessRuleIdDelete =
  os.postBusinessRulesBusinessRuleIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessRulesBusinessRuleIdDeactivate =
  os.postBusinessRulesBusinessRuleIdDeactivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBusinessRulesBusinessRuleId = os.getBusinessRulesBusinessRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBusinessRules = os.getBusinessRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessRules = os.postBusinessRules.handler(async ({ input }) => { throw new Error('Not implemented') })
