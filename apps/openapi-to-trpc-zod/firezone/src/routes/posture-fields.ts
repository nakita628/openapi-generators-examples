import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PostureFieldListResponseSchema } from '../components'

const t = initTRPC.create()

export const postureFieldsRouter = t.router({
  getPostureFields: t.procedure
    .input(
      z.object({
        provider: z
          .enum(['firezone', 'intune', 'iru', 'defender', 'santa', 'sentinelone', 'sophos'])
          .exactOptional(),
      }),
    )
    .output(PostureFieldListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
