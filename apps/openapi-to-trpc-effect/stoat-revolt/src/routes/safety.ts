import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DataReportContentSchema } from '../components'

const t = initTRPC.create()

export const safetyRouter = t.router({
  postSafetyReport: t.procedure
    .input(Schema.toStandardSchemaV1(DataReportContentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
