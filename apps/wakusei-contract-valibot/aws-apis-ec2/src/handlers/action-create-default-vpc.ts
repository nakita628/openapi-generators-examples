import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDefaultVpc = os.getActionCreateDefaultVpc.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateDefaultVpc = os.postActionCreateDefaultVpc.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
