import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeFastLaunchImages = os.getActionDescribeFastLaunchImages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeFastLaunchImages = os.postActionDescribeFastLaunchImages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
