import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBusinessRuleActivated = os.postBusinessRuleActivated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
