import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(ChatRequestSchema)
    .output(ChatCompletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Completions: t.procedure
    .input(CompletionRequestSchema)
    .output(CompletionFinalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure.output(ModelInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
