import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const opinionsRouter = t.router({
  postOpinions: t.procedure.input(Schema.toStandardSchemaV1(Schema.String)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
