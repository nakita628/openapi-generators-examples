import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDataflowGraphRequestSchema, GetDataflowGraphResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDataflowGraphRouter = t.router({
  postXAmzTargetAWSGlueGetDataflowGraph: t.procedure
    .input(Schema.toStandardSchemaV1(GetDataflowGraphRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDataflowGraphResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
