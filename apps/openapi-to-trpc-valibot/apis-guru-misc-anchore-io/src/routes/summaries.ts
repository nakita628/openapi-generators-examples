import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AnchoreImageTagSummaryListSchema } from '../components'

const t = initTRPC.create()

export const summariesRouter = t.router({
  getSummariesImagetags: t.procedure
    .input(
      v.object({
        image_status: v.optional(v.array(v.picklist(['all', 'active', 'deleting'])), ['active']),
      }),
    )
    .output(AnchoreImageTagSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
