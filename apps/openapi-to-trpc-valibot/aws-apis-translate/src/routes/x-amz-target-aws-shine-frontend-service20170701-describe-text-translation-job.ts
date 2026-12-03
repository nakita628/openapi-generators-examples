import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTextTranslationJobRequestSchema,
  DescribeTextTranslationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJob: t.procedure
    .input(DescribeTextTranslationJobRequestSchema)
    .output(DescribeTextTranslationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
