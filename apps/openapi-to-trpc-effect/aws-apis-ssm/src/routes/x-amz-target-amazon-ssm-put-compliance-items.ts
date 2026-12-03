import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutComplianceItemsRequestSchema, PutComplianceItemsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMPutComplianceItemsRouter = t.router({
  postXAmzTargetAmazonSSMPutComplianceItems: t.procedure
    .input(Schema.toStandardSchemaV1(PutComplianceItemsRequestSchema))
    .output(Schema.toStandardSchemaV1(PutComplianceItemsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
