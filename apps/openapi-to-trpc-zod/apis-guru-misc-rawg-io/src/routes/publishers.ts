import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PublisherSchema, PublisherSingleSchema } from '../components'

const t = initTRPC.create()

export const publishersRouter = t.router({
  getPublishers: t.procedure
    .input(z.object({ page: z.int().exactOptional(), page_size: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(PublisherSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublishersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PublisherSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
