import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAccessPreviewsResponseSchema } from '../components'

const t = initTRPC.create()

export const accessPreviewAnalyzerArnRouter = t.router({
  getAccessPreviewAnalyzerArn: t.procedure
    .input(
      z.object({
        analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
      }),
    )
    .output(ListAccessPreviewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
