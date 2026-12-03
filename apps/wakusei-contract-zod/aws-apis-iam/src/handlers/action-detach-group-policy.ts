import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetachGroupPolicy = os.getActionDetachGroupPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDetachGroupPolicy = os.postActionDetachGroupPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
