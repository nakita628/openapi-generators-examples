import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ServerLogRequestSchema } from '../components'

const t = initTRPC.create()

export const debugRouter = t.router({
  postDebugLog: t.procedure
    .input(Schema.toStandardSchemaV1(ServerLogRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
