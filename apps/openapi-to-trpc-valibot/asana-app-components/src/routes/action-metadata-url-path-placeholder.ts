import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const actionMetadataUrlPathPlaceholderRouter = t.router({
  getActionMetadataUrlPathPlaceholder: t.procedure
    .input(
      v.object({
        action: v.optional(v.string()),
        action_type: v.string(),
        project: v.string(),
        workspace: v.string(),
        user: v.string(),
        expires_at: v.string(),
      }),
    )
    .output(FormMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
