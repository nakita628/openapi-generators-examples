import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetDesiredCapacity = os.getActionSetDesiredCapacity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSetDesiredCapacity = os.postActionSetDesiredCapacity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
