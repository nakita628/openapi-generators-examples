import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDocgenTemplates = os.getDocgenTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocgenTemplates = os.postDocgenTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocgenTemplatesTemplateId = os.getDocgenTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDocgenTemplatesTemplateId = os.deleteDocgenTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocgenTemplatesTemplateIdTags = os.getDocgenTemplatesTemplateIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
