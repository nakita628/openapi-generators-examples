import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TrackListSchema, TrackResponseSchema } from '../components'

const t = initTRPC.create()

export const tracksRouter = t.router({
  getTracks: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2000)), 100),
        sort: v.optional(v.pipe(v.string(), v.maxCodePoints(512))),
        seed: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{1,64}$/))),
        ids: v.optional(v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(64))), v.maxLength(200))),
        include: v.optional(
          v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(64))), v.maxLength(32)),
        ),
      }),
    )
    .output(TrackListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(64)),
        include: v.optional(
          v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(64))), v.maxLength(32)),
        ),
      }),
    )
    .output(TrackResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
