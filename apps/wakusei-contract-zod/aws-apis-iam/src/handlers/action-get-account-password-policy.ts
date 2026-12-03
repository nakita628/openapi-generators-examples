import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetAccountPasswordPolicy = os.getActionGetAccountPasswordPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetAccountPasswordPolicy = os.postActionGetAccountPasswordPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
