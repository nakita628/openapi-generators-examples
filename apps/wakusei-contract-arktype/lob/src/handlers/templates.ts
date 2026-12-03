import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTemplatesTmplIdVersionsVrsnId = os.getTemplatesTmplIdVersionsVrsnId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplatesTmplIdVersionsVrsnId = os.postTemplatesTmplIdVersionsVrsnId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTemplatesTmplIdVersionsVrsnId = os.deleteTemplatesTmplIdVersionsVrsnId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplatesTmplIdVersions = os.getTemplatesTmplIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplatesTmplIdVersions = os.postTemplatesTmplIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplatesTmplId = os.getTemplatesTmplId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesTmplId = os.postTemplatesTmplId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTemplatesTmplId = os.deleteTemplatesTmplId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplates = os.getTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplates = os.postTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
