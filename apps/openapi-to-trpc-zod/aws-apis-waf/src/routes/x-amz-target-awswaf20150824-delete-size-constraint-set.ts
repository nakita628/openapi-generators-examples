import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteSizeConstraintSetRequestSchema,
  DeleteSizeConstraintSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteSizeConstraintSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteSizeConstraintSet: t.procedure
    .input(DeleteSizeConstraintSetRequestSchema)
    .output(DeleteSizeConstraintSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
