import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteThesaurusRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteThesaurusRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteThesaurus: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteThesaurusRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
