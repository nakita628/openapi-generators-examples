import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeSeverityLevelsRequestSchema,
  DescribeSeverityLevelsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeSeverityLevelsRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeSeverityLevels: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSeverityLevelsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSeverityLevelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
