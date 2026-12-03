import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUnclaimedDraftCreate = os.postUnclaimedDraftCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUnclaimedDraftCreateEmbedded = os.postUnclaimedDraftCreateEmbedded.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUnclaimedDraftCreateEmbeddedWithTemplate =
  os.postUnclaimedDraftCreateEmbeddedWithTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUnclaimedDraftEditAndResendSignatureRequestId =
  os.postUnclaimedDraftEditAndResendSignatureRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
