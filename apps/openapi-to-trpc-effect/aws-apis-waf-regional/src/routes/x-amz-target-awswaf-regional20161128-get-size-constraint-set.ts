import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetSizeConstraintSetRequestSchema,
  GetSizeConstraintSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetSizeConstraintSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetSizeConstraintSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetSizeConstraintSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSizeConstraintSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
