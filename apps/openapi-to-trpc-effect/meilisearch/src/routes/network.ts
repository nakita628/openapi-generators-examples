import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NetworkSchema } from '../components'

const t = initTRPC.create()

export const networkRouter = t.router({
  getNetwork: t.procedure.output(Schema.toStandardSchemaV1(NetworkSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchNetwork: t.procedure
    .input(Schema.toStandardSchemaV1(NetworkSchema))
    .output(Schema.toStandardSchemaV1(NetworkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
