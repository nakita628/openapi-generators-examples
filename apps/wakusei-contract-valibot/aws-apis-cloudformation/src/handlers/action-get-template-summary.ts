import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetTemplateSummary = os.getActionGetTemplateSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetTemplateSummary = os.postActionGetTemplateSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
