import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateApplicationVersion = os.getActionCreateApplicationVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateApplicationVersion = os.postActionCreateApplicationVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
