import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateThesaurusRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateThesaurusRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateThesaurus: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateThesaurusRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
