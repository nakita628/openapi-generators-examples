import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenerateRequestSchema } from '../components'

const t = initTRPC.create()

export const generateStreamRouter = t.router({
  postGenerateStream: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
