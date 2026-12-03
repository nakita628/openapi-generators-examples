import { initTRPC, TRPCError } from '@trpc/server'
import { AttachedResourceResponseSchema, OnSubmitCallbackRequestSchema } from '../components'

const t = initTRPC.create()

export const onSubmitCallbackPathPlaceholderRouter = t.router({
  postOnSubmitCallbackPathPlaceholder: t.procedure
    .input(OnSubmitCallbackRequestSchema)
    .output(AttachedResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
