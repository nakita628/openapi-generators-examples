import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AnchoreImageTagSummaryListSchema } from '../components'

const t = initTRPC.create()

export const summariesRouter = t.router({
  getSummariesImagetags: t.procedure
    .input(
      z.object({
        image_status: z
          .array(z.enum(['all', 'active', 'deleting']))
          .default(['active'])
          .exactOptional(),
      }),
    )
    .output(AnchoreImageTagSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
