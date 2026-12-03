import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJobTemplatesJobTemplateId = os.getJobTemplatesJobTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putJobTemplatesJobTemplateId = os.putJobTemplatesJobTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteJobTemplatesJobTemplateId = os.deleteJobTemplatesJobTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getJobTemplates = os.getJobTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
