import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTrustRequestSchema, UpdateTrustResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UpdateTrustRouter = t.router({
  postXAmzTargetDirectoryService20150416UpdateTrust: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTrustRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTrustResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
