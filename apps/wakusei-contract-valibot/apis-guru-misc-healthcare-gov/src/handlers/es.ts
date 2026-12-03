import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEsBlogPageNameMediaTypeExtension = os.getEsBlogPageNameMediaTypeExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEsGlossaryPageNameMediaTypeExtension =
  os.getEsGlossaryPageNameMediaTypeExtension.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEsQuestionPageNameMediaTypeExtension =
  os.getEsQuestionPageNameMediaTypeExtension.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEsPageNameMediaTypeExtension = os.getEsPageNameMediaTypeExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEsStateNameMediaTypeExtension = os.getEsStateNameMediaTypeExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
