import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCopyOptionGroup = os.getActionCopyOptionGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCopyOptionGroup = os.postActionCopyOptionGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
