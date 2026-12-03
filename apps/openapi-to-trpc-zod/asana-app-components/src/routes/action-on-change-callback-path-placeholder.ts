import { initTRPC, TRPCError } from '@trpc/server'
import { ActionFormOnChangeRequestSchema, FormMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const actionOnChangeCallbackPathPlaceholderRouter = t.router({
  postActionOnChangeCallbackPathPlaceholder: t.procedure
    .input(ActionFormOnChangeRequestSchema)
    .output(FormMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
