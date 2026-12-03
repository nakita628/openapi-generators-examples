import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribePatchGroupStateRequestSchema,
  DescribePatchGroupStateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribePatchGroupStateRouter = t.router({
  postXAmzTargetAmazonSSMDescribePatchGroupState: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePatchGroupStateRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePatchGroupStateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
