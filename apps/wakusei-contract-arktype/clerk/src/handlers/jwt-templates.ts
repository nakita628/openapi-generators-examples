import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJwtTemplates = os.getJwtTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJwtTemplates = os.postJwtTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJwtTemplatesTemplateId = os.getJwtTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteJwtTemplatesTemplateId = os.deleteJwtTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchJwtTemplatesTemplateId = os.patchJwtTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
