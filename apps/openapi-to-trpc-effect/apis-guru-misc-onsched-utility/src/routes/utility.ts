import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ThreadPoolInfoSchema } from '../components'

const t = initTRPC.create()

export const utilityRouter = t.router({
  getUtilityV1HealthHeartbeat: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUtilityV1HealthThreadinfo: t.procedure
    .output(Schema.toStandardSchemaV1(ThreadPoolInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
