import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiHealthStatusSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure.output(Schema.toStandardSchemaV1(ApiHealthStatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
