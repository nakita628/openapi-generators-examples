import { initTRPC, TRPCError } from '@trpc/server'
import { CreateThesaurusRequestSchema, CreateThesaurusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateThesaurusRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateThesaurus: t.procedure
    .input(CreateThesaurusRequestSchema)
    .output(CreateThesaurusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
