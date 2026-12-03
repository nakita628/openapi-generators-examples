import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postParticipantCompleteAttachmentUploadXAmzBearer =
  os.postParticipantCompleteAttachmentUploadXAmzBearer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postParticipantConnectionXAmzBearer = os.postParticipantConnectionXAmzBearer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postParticipantDisconnectXAmzBearer = os.postParticipantDisconnectXAmzBearer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postParticipantAttachmentXAmzBearer = os.postParticipantAttachmentXAmzBearer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postParticipantTranscriptXAmzBearer = os.postParticipantTranscriptXAmzBearer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postParticipantEventXAmzBearer = os.postParticipantEventXAmzBearer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postParticipantMessageXAmzBearer = os.postParticipantMessageXAmzBearer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postParticipantStartAttachmentUploadXAmzBearer =
  os.postParticipantStartAttachmentUploadXAmzBearer.handler(async ({ input }) => { throw new Error('Not implemented') })
