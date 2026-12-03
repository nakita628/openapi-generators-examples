import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateApplication = os.getActionCreateApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateApplication = os.postActionCreateApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
