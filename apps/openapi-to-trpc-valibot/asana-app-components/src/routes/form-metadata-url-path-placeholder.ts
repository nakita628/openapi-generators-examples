import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const formMetadataUrlPathPlaceholderRouter = t.router({
  getFormMetadataUrlPathPlaceholder: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        task: v.string(),
        user: v.string(),
        expires_at: v.string(),
      }),
    )
    .output(FormMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
