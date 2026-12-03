import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RanActionResponseSchema, RunActionRequestSchema } from '../components'

const t = initTRPC.create()

export const runActionUrlPathPlaceholderRouter = t.router({
  postRunActionUrlPathPlaceholder: t.procedure
    .input(Schema.toStandardSchemaV1(RunActionRequestSchema))
    .output(Schema.toStandardSchemaV1(RanActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
