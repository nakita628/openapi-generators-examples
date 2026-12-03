import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RebootNodeRequestSchema, RebootNodeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3RebootNodeRouter = t.router({
  postXAmzTargetAmazonDAXV3RebootNode: t.procedure
    .input(Schema.toStandardSchemaV1(RebootNodeRequestSchema))
    .output(Schema.toStandardSchemaV1(RebootNodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
