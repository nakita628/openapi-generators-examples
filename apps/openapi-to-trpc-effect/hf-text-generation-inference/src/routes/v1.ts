import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ChatCompletionSchema,
  ChatRequestSchema,
  CompletionFinalSchema,
  CompletionRequestSchema,
  ModelInfoSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ChatCompletions: t.procedure
    .input(Schema.toStandardSchemaV1(ChatRequestSchema))
    .output(Schema.toStandardSchemaV1(ChatCompletionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Completions: t.procedure
    .input(Schema.toStandardSchemaV1(CompletionRequestSchema))
    .output(Schema.toStandardSchemaV1(CompletionFinalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure.output(Schema.toStandardSchemaV1(ModelInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
