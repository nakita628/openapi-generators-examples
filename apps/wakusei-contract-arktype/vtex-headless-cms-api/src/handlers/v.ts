import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVCmsApiBuilderId = os.getVCmsApiBuilderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVCmsApiBuilderIdContentType = os.getVCmsApiBuilderIdContentType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVCmsApiBuilderIdContentTypeDocumentId =
  os.getVCmsApiBuilderIdContentTypeDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
