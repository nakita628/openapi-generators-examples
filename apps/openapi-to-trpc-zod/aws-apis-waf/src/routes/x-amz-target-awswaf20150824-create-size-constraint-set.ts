import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateSizeConstraintSetRequestSchema,
  CreateSizeConstraintSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateSizeConstraintSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateSizeConstraintSet: t.procedure
    .input(CreateSizeConstraintSetRequestSchema)
    .output(CreateSizeConstraintSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
