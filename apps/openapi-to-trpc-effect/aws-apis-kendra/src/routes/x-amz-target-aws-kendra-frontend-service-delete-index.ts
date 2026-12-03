import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteIndexRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteIndexRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteIndex: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteIndexRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
