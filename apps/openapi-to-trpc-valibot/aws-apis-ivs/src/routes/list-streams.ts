import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListStreamsResponseSchema, StreamHealthSchema } from '../components'

const t = initTRPC.create()

export const ListStreamsRouter = t.router({
  postListStreams: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filterBy: v.pipe(
            v.partial(
              v.object({
                health: v.intersect([
                  StreamHealthSchema,
                  v.pipe(v.any(), v.description('The stream’s health.')),
                ]),
              }),
            ),
            v.description('Object specifying the stream attribute on which to filter.'),
          ),
        }),
      ),
    )
    .output(ListStreamsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
