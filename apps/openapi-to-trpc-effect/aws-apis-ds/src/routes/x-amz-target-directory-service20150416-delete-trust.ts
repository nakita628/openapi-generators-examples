import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTrustRequestSchema, DeleteTrustResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeleteTrustRouter = t.router({
  postXAmzTargetDirectoryService20150416DeleteTrust: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTrustRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTrustResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
