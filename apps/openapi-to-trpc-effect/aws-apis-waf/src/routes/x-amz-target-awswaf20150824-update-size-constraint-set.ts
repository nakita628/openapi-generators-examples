import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateSizeConstraintSetRequestSchema,
  UpdateSizeConstraintSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateSizeConstraintSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateSizeConstraintSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSizeConstraintSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSizeConstraintSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
