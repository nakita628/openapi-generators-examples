import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisableImageDeprecation = os.getActionDisableImageDeprecation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDisableImageDeprecation = os.postActionDisableImageDeprecation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
