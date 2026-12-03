import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPagespeedonlineV5RunPagespeed = os.getPagespeedonlineV5RunPagespeed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
