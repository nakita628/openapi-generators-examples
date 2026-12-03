import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const restartRouter = t.router({
  postRestart: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
