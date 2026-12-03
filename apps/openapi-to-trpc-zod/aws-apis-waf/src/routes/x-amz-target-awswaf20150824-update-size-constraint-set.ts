import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateSizeConstraintSetRequestSchema,
  UpdateSizeConstraintSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateSizeConstraintSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateSizeConstraintSet: t.procedure
    .input(UpdateSizeConstraintSetRequestSchema)
    .output(UpdateSizeConstraintSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
