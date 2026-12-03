import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCrmExtensionsCalling202609InboundCall =
  os.postCrmExtensionsCalling202609InboundCall.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmExtensionsCalling202609Transcripts =
  os.postCrmExtensionsCalling202609Transcripts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmExtensionsCalling202609TranscriptsTranscriptId =
  os.getCrmExtensionsCalling202609TranscriptsTranscriptId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCrmExtensionsCalling202609TranscriptsTranscriptId =
  os.deleteCrmExtensionsCalling202609TranscriptsTranscriptId.handler(async ({ input }) => { throw new Error('Not implemented') })
