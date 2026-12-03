import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateChatCompletionRequestSchema,
  CreateChatCompletionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const chatRouter = t.router({
  postChatCompletions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateChatCompletionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateChatCompletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
