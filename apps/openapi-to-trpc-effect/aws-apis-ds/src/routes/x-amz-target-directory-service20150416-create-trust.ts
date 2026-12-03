import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTrustRequestSchema, CreateTrustResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateTrustRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateTrust: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTrustRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTrustResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
