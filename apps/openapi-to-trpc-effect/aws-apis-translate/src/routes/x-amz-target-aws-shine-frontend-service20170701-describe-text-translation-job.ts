import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTextTranslationJobRequestSchema,
  DescribeTextTranslationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTextTranslationJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTextTranslationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
