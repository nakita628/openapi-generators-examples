import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIssueTriggers = os.getIssueTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIssueTriggers = os.postIssueTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIssueTriggers = os.putIssueTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIssueTriggersId = os.getIssueTriggersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIssueTriggersId = os.putIssueTriggersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIssueTriggersId = os.deleteIssueTriggersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIssueTriggersIdDisable = os.putIssueTriggersIdDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putIssueTriggersIdEnable = os.putIssueTriggersIdEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
