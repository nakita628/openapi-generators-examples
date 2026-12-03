import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteUserPolicy = os.getActionDeleteUserPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteUserPolicy = os.postActionDeleteUserPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
