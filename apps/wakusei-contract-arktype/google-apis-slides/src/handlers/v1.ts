import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Presentations = os.postV1Presentations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PresentationsPresentationId = os.getV1PresentationsPresentationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PresentationsPresentationIdPagesPageObjectId =
  os.getV1PresentationsPresentationIdPagesPageObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PresentationsPresentationIdPagesPageObjectIdThumbnail =
  os.getV1PresentationsPresentationIdPagesPageObjectIdThumbnail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PresentationsPresentationIdBatchUpdate =
  os.postV1PresentationsPresentationIdBatchUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
