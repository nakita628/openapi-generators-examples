import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamsTemplates = os.getTeamsTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamsTemplates = os.postTeamsTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTemplatesCount = os.getTeamsTemplatesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTemplatesTeamsTemplateId = os.getTeamsTemplatesTeamsTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTeamsTemplatesTeamsTemplateId = os.deleteTeamsTemplatesTeamsTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTeamsTemplatesTeamsTemplateId = os.patchTeamsTemplatesTeamsTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
