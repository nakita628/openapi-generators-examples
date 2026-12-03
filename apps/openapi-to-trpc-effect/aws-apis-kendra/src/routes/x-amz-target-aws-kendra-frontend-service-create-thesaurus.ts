import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateThesaurusRequestSchema, CreateThesaurusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateThesaurusRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateThesaurus: t.procedure
    .input(Schema.toStandardSchemaV1(CreateThesaurusRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateThesaurusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
