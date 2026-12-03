import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMemberJoiningRules = os.getMemberJoiningRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMemberJoiningRules = os.postMemberJoiningRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMemberJoiningRulesId = os.getMemberJoiningRulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMemberJoiningRulesId = os.putMemberJoiningRulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMemberJoiningRulesId = os.deleteMemberJoiningRulesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMemberJoiningRulesId = os.patchMemberJoiningRulesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
