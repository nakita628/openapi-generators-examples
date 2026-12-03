import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDesignerTemplates = os.getDesignerTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDesignerTemplates = os.postDesignerTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDesignerTemplatesPreview = os.postDesignerTemplatesPreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDesignerTemplatesId = os.getDesignerTemplatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDesignerTemplatesId = os.putDesignerTemplatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDesignerTemplatesId = os.deleteDesignerTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDesignerTemplatesIdGenerate = os.postDesignerTemplatesIdGenerate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
