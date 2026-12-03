import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSignTemplates = os.getSignTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSignTemplatesTemplateId = os.getSignTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
