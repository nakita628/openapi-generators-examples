import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VerifyTrustRequestSchema, VerifyTrustResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416VerifyTrustRouter = t.router({
  postXAmzTargetDirectoryService20150416VerifyTrust: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyTrustRequestSchema))
    .output(Schema.toStandardSchemaV1(VerifyTrustResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
