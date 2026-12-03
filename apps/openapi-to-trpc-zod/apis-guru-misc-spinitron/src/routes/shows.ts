import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BaseIndexResponseSchema, ShowSchema } from '../components'

const t = initTRPC.create()

export const showsRouter = t.router({
  getShows: t.procedure
    .input(
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        count: z.int().min(1).default(20).exactOptional(),
        page: z.int().min(1).exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        expand: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseIndexResponseSchema,
        z.object({ items: z.array(ShowSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        fields: z.array(z.string()).exactOptional(),
        expand: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ShowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
