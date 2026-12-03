import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetRulePriorities = os.getActionSetRulePriorities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSetRulePriorities = os.postActionSetRulePriorities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
