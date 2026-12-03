import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AwayStatusReasonListSchema } from '../components'

const t = initTRPC.create()

export const awayStatusReasonsRouter = t.router({
  getAwayStatusReasons: t.procedure
    .output(Schema.toStandardSchemaV1(AwayStatusReasonListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
