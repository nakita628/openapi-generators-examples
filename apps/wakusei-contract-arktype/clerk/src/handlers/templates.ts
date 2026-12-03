import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTemplatesTemplateType = os.getTemplatesTemplateType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesTemplateTypeSlug = os.getTemplatesTemplateTypeSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTemplatesTemplateTypeSlug = os.putTemplatesTemplateTypeSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplatesTemplateTypeSlugRevert = os.postTemplatesTemplateTypeSlugRevert.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplatesTemplateTypeSlugPreview = os.postTemplatesTemplateTypeSlugPreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplatesTemplateTypeSlugToggleDelivery =
  os.postTemplatesTemplateTypeSlugToggleDelivery.handler(async ({ input }) => { throw new Error('Not implemented') })
