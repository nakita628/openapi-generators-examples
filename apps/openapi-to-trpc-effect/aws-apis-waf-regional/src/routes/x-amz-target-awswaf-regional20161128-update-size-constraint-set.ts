import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateSizeConstraintSetRequestSchema,
  UpdateSizeConstraintSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateSizeConstraintSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateSizeConstraintSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSizeConstraintSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSizeConstraintSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
