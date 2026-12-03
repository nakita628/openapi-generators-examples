import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const bng2latlongRouter = t.router({
  getBng2latlongEastingNorthing: t.procedure
    .input(z.object({ easting: z.int(), northing: z.int() }))
    .output(
      z.object({
        easting: z
          .int()
          .meta({ examples: [326897] })
          .exactOptional(),
        error: z
          .string()
          .meta({
            examples: [
              'Both <easting> and <northing> must be provided, must be positive integers, and must be within range.',
            ],
          })
          .exactOptional(),
        latitude: z
          .number()
          .meta({ examples: [55.95271] })
          .exactOptional(),
        longitude: z
          .number()
          .meta({ examples: [-3.17227] })
          .exactOptional(),
        northing: z
          .int()
          .meta({ examples: [673919] })
          .exactOptional(),
        status: z.enum(['ok', 'error']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
