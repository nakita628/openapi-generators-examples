import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAccessPreviewsResponseSchema } from '../components'

const t = initTRPC.create()

export const accessPreviewAnalyzerArnRouter = t.router({
  getAccessPreviewAnalyzerArn: t.procedure
    .input(
      v.object({
        analyzerArn: v.pipe(
          v.string(),
          v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ListAccessPreviewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
