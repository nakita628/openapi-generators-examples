import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetachUserPolicy = os.getActionDetachUserPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDetachUserPolicy = os.postActionDetachUserPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
