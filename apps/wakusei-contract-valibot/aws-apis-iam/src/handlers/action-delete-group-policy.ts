import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteGroupPolicy = os.getActionDeleteGroupPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteGroupPolicy = os.postActionDeleteGroupPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
