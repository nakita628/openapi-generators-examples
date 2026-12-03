import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PingResourceSchema } from '../components'

const t = initTRPC.create()

export const pingRouter = t.router({
  getPing: t.procedure.output(Schema.toStandardSchemaV1(PingResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headPing: t.procedure.output(Schema.toStandardSchemaV1(PingResourceSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
