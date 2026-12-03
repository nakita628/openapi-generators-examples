import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTemplates = os.getTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplates = os.postTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesTemplateId = os.getTemplatesTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesTemplateId = os.postTemplatesTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTemplatesTemplateId = os.deleteTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTemplatesTemplateId = os.patchTemplatesTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesTemplateIdVersions = os.postTemplatesTemplateIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplatesTemplateIdVersionsVersionId =
  os.getTemplatesTemplateIdVersionsVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTemplatesTemplateIdVersionsVersionId =
  os.deleteTemplatesTemplateIdVersionsVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTemplatesTemplateIdVersionsVersionId =
  os.patchTemplatesTemplateIdVersionsVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesTemplateIdVersionsVersionIdActivate =
  os.postTemplatesTemplateIdVersionsVersionIdActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
