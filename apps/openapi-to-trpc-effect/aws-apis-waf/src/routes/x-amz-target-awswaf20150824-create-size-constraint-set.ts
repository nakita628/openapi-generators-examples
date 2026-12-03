import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateSizeConstraintSetRequestSchema,
  CreateSizeConstraintSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateSizeConstraintSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateSizeConstraintSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSizeConstraintSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSizeConstraintSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
