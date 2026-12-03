import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VmmPingResponseSchema } from '../components'

const t = initTRPC.create()

export const vmmPingRouter = t.router({
  getVmmPing: t.procedure.output(Schema.toStandardSchemaV1(VmmPingResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
