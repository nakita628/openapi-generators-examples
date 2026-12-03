import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OpenAIChatCompletionRequestSchema,
  OpenAIChatCompletionResponseSchema,
  OpenAIModelListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Models: t.procedure
    .output(Schema.toStandardSchemaV1(OpenAIModelListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChatCompletions: t.procedure
    .input(Schema.toStandardSchemaV1(OpenAIChatCompletionRequestSchema))
    .output(Schema.toStandardSchemaV1(OpenAIChatCompletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
