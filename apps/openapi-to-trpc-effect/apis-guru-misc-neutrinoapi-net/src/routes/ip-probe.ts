import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IPProbeResponseSchema } from '../components'

const t = initTRPC.create()

export const ipProbeRouter = t.router({
  getIpProbe: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ip: Schema.String })))
    .output(Schema.toStandardSchemaV1(IPProbeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
