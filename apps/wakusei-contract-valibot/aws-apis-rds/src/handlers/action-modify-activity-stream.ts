import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyActivityStream = os.getActionModifyActivityStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyActivityStream = os.postActionModifyActivityStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
