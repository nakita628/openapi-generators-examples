import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const formMetadataUrlPathPlaceholderRouter = t.router({
  getFormMetadataUrlPathPlaceholder: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        task: z.string(),
        user: z.string(),
        expires_at: z.string(),
      }),
    )
    .output(FormMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
