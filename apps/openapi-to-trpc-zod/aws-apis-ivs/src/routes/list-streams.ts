import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListStreamsResponseSchema, StreamHealthSchema } from '../components'

const t = initTRPC.create()

export const ListStreamsRouter = t.router({
  postListStreams: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filterBy: z
          .object({
            health: z
              .intersection(
                StreamHealthSchema,
                z.any().meta({ description: 'The stream’s health.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Object specifying the stream attribute on which to filter.' })
          .exactOptional(),
      }),
    )
    .output(ListStreamsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
