import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachGroupPolicy = os.getActionAttachGroupPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAttachGroupPolicy = os.postActionAttachGroupPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
