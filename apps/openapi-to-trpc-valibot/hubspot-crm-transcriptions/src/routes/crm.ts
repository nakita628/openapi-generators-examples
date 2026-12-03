import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CompletedThirdPartyCallRequestSchema,
  CompletedThirdPartyCallResponseSchema,
  TranscriptCreateRequestSchema,
  TranscriptCreateResponseSchema,
  TranscriptResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  postCrmExtensionsCalling202609InboundCall: t.procedure
    .input(CompletedThirdPartyCallRequestSchema)
    .output(CompletedThirdPartyCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609Transcripts: t.procedure
    .input(TranscriptCreateRequestSchema)
    .output(TranscriptCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609TranscriptsTranscriptId: t.procedure
    .input(v.object({ transcriptId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(TranscriptResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCalling202609TranscriptsTranscriptId: t.procedure
    .input(v.object({ transcriptId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
