import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyTargetGroupAttributes = os.getActionModifyTargetGroupAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyTargetGroupAttributes =
  os.postActionModifyTargetGroupAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
