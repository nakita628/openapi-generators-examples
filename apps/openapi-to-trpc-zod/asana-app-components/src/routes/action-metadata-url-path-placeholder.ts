import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const actionMetadataUrlPathPlaceholderRouter = t.router({
  getActionMetadataUrlPathPlaceholder: t.procedure
    .input(
      z.object({
        action: z.string().exactOptional(),
        action_type: z.string(),
        project: z.string(),
        workspace: z.string(),
        user: z.string(),
        expires_at: z.string(),
      }),
    )
    .output(FormMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
