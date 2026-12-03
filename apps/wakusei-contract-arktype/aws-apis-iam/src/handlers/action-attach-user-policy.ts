import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachUserPolicy = os.getActionAttachUserPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAttachUserPolicy = os.postActionAttachUserPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
