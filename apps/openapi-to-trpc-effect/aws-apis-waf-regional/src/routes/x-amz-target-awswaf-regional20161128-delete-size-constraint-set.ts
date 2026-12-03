import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteSizeConstraintSetRequestSchema,
  DeleteSizeConstraintSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteSizeConstraintSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteSizeConstraintSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSizeConstraintSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSizeConstraintSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
