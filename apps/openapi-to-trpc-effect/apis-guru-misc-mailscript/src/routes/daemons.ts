import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const daemonsRouter = t.router({
  getDaemonsDaemonToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ daemon: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
