import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const resendEmailConfirmationRouter = t.router({
  postResendEmailConfirmation: t.procedure
    .output(
      z.intersection(
        OperationStatusSchema,
        z.object({
          status: z.enum(['success', 'already_confirmed']).default('success').exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
