import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteApplication = os.getActionDeleteApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteApplication = os.postActionDeleteApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
