import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ForumPostSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const CommunityContentRouter = t.router({
  getCommunityContentGetSortMediaFilterPage: t.procedure
    .input(z.object({ mediaFilter: z.int32(), page: z.int32(), sort: z.int() }))
    .output(
      z.object({
        Response: ForumPostSearchResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
