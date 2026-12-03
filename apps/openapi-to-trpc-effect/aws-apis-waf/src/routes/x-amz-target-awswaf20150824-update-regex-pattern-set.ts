import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateRegexPatternSetRequestSchema,
  UpdateRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateRegexPatternSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRegexPatternSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRegexPatternSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
