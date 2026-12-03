import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionResponseForecastSubmissionEventForwardPagingSchema } from '../components'

const t = initTRPC.create()

export const forecastSubmissionsRouter = t.router({
  getForecastSubmissions202609Events: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(100)
          .meta({ examples: [null] })
          .exactOptional(),
        occurredAfter: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        occurredBefore: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseForecastSubmissionEventForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
