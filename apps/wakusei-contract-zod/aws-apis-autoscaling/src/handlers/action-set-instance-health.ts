import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetInstanceHealth = os.getActionSetInstanceHealth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSetInstanceHealth = os.postActionSetInstanceHealth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
