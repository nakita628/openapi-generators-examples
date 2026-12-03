import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisableFastLaunch = os.getActionDisableFastLaunch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDisableFastLaunch = os.postActionDisableFastLaunch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
