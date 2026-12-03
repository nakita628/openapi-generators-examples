import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ServerSchema } from '../components'

const t = initTRPC.create()

export const serverRouter = t.router({
  getServer: t.procedure.output(Schema.toStandardSchemaV1(ServerSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServer: t.procedure
    .input(Schema.toStandardSchemaV1(ServerSchema))
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
