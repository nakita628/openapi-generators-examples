import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const resendEmailConfirmationRouter = t.router({
  postResendEmailConfirmation: t.procedure
    .output(
      v.intersect([
        OperationStatusSchema,
        v.object({ status: v.optional(v.picklist(['success', 'already_confirmed']), 'success') }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
