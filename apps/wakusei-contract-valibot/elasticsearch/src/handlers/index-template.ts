import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIndexTemplateName = os.getIndexTemplateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIndexTemplateName = os.postIndexTemplateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIndexTemplateName = os.putIndexTemplateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIndexTemplateName = os.deleteIndexTemplateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIndexTemplate = os.getIndexTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIndexTemplateSimulateIndexName = os.postIndexTemplateSimulateIndexName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIndexTemplateSimulate = os.postIndexTemplateSimulate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIndexTemplateSimulateName = os.postIndexTemplateSimulateName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
