import { initTRPC, TRPCError } from '@trpc/server'
import { FormMetadataResponseSchema, FormOnChangeRequestSchema } from '../components'

const t = initTRPC.create()

export const onChangeCallbackPathPlaceholderRouter = t.router({
  postOnChangeCallbackPathPlaceholder: t.procedure
    .input(FormOnChangeRequestSchema)
    .output(FormMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
