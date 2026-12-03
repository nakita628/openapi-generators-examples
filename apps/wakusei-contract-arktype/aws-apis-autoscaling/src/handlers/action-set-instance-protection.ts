import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetInstanceProtection = os.getActionSetInstanceProtection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSetInstanceProtection = os.postActionSetInstanceProtection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
