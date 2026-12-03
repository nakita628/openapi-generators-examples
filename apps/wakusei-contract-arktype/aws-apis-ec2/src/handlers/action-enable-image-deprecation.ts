import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableImageDeprecation = os.getActionEnableImageDeprecation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionEnableImageDeprecation = os.postActionEnableImageDeprecation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
