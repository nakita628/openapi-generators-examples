import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRuleConfig = os.getRuleConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRuleConfigRuleEntity = os.postRuleConfigRuleEntity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRuleConfigRuleEntityDocumentId = os.postRuleConfigRuleEntityDocumentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRuleConfigWhereToSearchDocumentId =
  os.postRuleConfigWhereToSearchDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRuleConfigScope = os.getRuleConfigScope.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRuleConfigScope = os.deleteRuleConfigScope.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRuleConfigScope = os.patchRuleConfigScope.handler(async ({ input }) => { throw new Error('Not implemented') })
