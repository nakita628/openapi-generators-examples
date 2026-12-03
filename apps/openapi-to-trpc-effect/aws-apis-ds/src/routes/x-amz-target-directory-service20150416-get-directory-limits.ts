import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDirectoryLimitsRequestSchema, GetDirectoryLimitsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416GetDirectoryLimitsRouter = t.router({
  postXAmzTargetDirectoryService20150416GetDirectoryLimits: t.procedure
    .input(Schema.toStandardSchemaV1(GetDirectoryLimitsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDirectoryLimitsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
