import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetAllStreamTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsStreams: t.procedure
    .input(
      v.partial(
        v.object({
          tag_id: v.array(v.string()),
          first: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          after: v.string(),
        }),
      ),
    )
    .output(GetAllStreamTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
