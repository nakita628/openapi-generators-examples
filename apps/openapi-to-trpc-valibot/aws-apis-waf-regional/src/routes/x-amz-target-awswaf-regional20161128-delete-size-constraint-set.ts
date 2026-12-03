import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteSizeConstraintSetRequestSchema,
  DeleteSizeConstraintSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteSizeConstraintSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteSizeConstraintSet: t.procedure
    .input(DeleteSizeConstraintSetRequestSchema)
    .output(DeleteSizeConstraintSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
