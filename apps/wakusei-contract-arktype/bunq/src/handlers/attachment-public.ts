import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAttachmentPublic = os.postAttachmentPublic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAttachmentPublicItemId = os.getAttachmentPublicItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAttachmentPublicAttachmentPublicUUIDContent =
  os.getAttachmentPublicAttachmentPublicUUIDContent.handler(async ({ input }) => { throw new Error('Not implemented') })
