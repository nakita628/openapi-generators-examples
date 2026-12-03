import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const bng2latlongRouter = t.router({
  getBng2latlongEastingNorthing: t.procedure
    .input(
      v.object({
        easting: v.pipe(v.number(), v.integer()),
        northing: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(
      v.partial(
        v.object({
          easting: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [326897] })),
          error: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Both <easting> and <northing> must be provided, must be positive integers, and must be within range.',
              ],
            }),
          ),
          latitude: v.pipe(v.number(), v.metadata({ examples: [55.95271] })),
          longitude: v.pipe(v.number(), v.metadata({ examples: [-3.17227] })),
          northing: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [673919] })),
          status: v.picklist(['ok', 'error']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
