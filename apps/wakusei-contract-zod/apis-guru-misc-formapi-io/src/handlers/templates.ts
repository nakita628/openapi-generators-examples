import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTemplates = os.getTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplates = os.postTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesTemplateId = os.getTemplatesTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTemplatesTemplateId = os.putTemplatesTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTemplatesTemplateIdAddFields = os.putTemplatesTemplateIdAddFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplatesTemplateIdCopy = os.postTemplatesTemplateIdCopy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplatesTemplateIdMove = os.postTemplatesTemplateIdMove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplatesTemplateIdSchema = os.getTemplatesTemplateIdSchema.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplatesTemplateIdSubmissions = os.getTemplatesTemplateIdSubmissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplatesTemplateIdSubmissions = os.postTemplatesTemplateIdSubmissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplatesTemplateIdSubmissionsBatch =
  os.postTemplatesTemplateIdSubmissionsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesTemplateIdFullTrue = os.getTemplatesTemplateIdFullTrue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
