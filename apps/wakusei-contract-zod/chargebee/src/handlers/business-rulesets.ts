import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBusinessRulesetsBusinessRulesetId = os.getBusinessRulesetsBusinessRulesetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBusinessRulesetsBusinessRulesetId =
  os.postBusinessRulesetsBusinessRulesetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessRulesetsBusinessRulesetIdRemoveRules =
  os.postBusinessRulesetsBusinessRulesetIdRemoveRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessRulesetsBusinessRulesetIdDelete =
  os.postBusinessRulesetsBusinessRulesetIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessRulesetsBusinessRulesetIdDeactivate =
  os.postBusinessRulesetsBusinessRulesetIdDeactivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBusinessRulesetsBusinessRulesetIdRules =
  os.getBusinessRulesetsBusinessRulesetIdRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBusinessRulesets = os.getBusinessRulesets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessRulesets = os.postBusinessRulesets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessRulesetsBusinessRulesetIdActivate =
  os.postBusinessRulesetsBusinessRulesetIdActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessRulesetsBusinessRulesetIdAddRules =
  os.postBusinessRulesetsBusinessRulesetIdAddRules.handler(async ({ input }) => { throw new Error('Not implemented') })
