import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTemplates = os.getTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplates = os.postTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesOutput = os.postTemplatesOutput.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesTemplateId = os.getTemplatesTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTemplatesTemplateId = os.putTemplatesTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTemplatesTemplateId = os.deleteTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplatesTemplateIdCopy = os.postTemplatesTemplateIdCopy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplatesTemplateIdEditor = os.postTemplatesTemplateIdEditor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplatesTemplateIdOutput = os.postTemplatesTemplateIdOutput.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
