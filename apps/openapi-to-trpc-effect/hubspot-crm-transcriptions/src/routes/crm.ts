import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(CompletedThirdPartyCallRequestSchema))
    .output(Schema.toStandardSchemaV1(CompletedThirdPartyCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609Transcripts: t.procedure
    .input(Schema.toStandardSchemaV1(TranscriptCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TranscriptCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609TranscriptsTranscriptId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transcriptId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TranscriptResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCalling202609TranscriptsTranscriptId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transcriptId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
