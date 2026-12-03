import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AiAskSchema,
  AiExtractSchema,
  AiExtractStructuredResponseSchema,
  AiExtractStructuredSchema,
  AiResponseFullSchema,
  AiResponseSchema,
  AiTextGenSchema,
} from '../components'

const t = initTRPC.create()

export const aiRouter = t.router({
  postAiAsk: t.procedure
    .input(Schema.toStandardSchemaV1(AiAskSchema))
    .output(Schema.toStandardSchemaV1(AiResponseFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiTextGen: t.procedure
    .input(Schema.toStandardSchemaV1(AiTextGenSchema))
    .output(Schema.toStandardSchemaV1(AiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiExtract: t.procedure
    .input(Schema.toStandardSchemaV1(AiExtractSchema))
    .output(Schema.toStandardSchemaV1(AiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiExtractStructured: t.procedure
    .input(Schema.toStandardSchemaV1(AiExtractStructuredSchema))
    .output(Schema.toStandardSchemaV1(AiExtractStructuredResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
