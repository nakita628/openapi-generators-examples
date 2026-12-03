import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetAllStreamTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsStreams: t.procedure
    .input(
      z.object({
        tag_id: z.array(z.string()).exactOptional(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetAllStreamTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
