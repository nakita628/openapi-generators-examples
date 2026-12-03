import { initTRPC, TRPCError } from '@trpc/server'
import { ActionFormSubmissionRequestSchema } from '../components'

const t = initTRPC.create()

export const actionOnSubmitCallbackPathPlaceholderRouter = t.router({
  postActionOnSubmitCallbackPathPlaceholder: t.procedure
    .input(ActionFormSubmissionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
