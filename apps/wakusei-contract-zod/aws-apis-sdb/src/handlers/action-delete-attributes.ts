import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteAttributes = os.getActionDeleteAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteAttributes = os.postActionDeleteAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
