import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TrackListSchema, TrackResponseSchema } from '../components'

const t = initTRPC.create()

export const tracksRouter = t.router({
  getTracks: t.procedure
    .input(
      z.object({
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(2000).default(100).exactOptional(),
        sort: z.string().max(512).exactOptional(),
        seed: z
          .string()
          .regex(/^[A-Za-z0-9_-]{1,64}$/)
          .exactOptional(),
        ids: z.array(z.string().max(64)).max(200).exactOptional(),
        include: z.array(z.string().max(64)).max(32).exactOptional(),
      }),
    )
    .output(TrackListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksId: t.procedure
    .input(
      z.object({
        id: z.string().max(64),
        include: z.array(z.string().max(64)).max(32).exactOptional(),
      }),
    )
    .output(TrackResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
