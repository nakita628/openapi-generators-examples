import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeFpgaImages = os.getActionDescribeFpgaImages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeFpgaImages = os.postActionDescribeFpgaImages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
