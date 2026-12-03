import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MaxTeamMetricSchema, TeamMetricSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsTeamIDMetrics: t.procedure
    .input(
      v.object({
        teamID: v.string(),
        start: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description(
              'Unix timestamp for the end of the interval, in seconds, for which the metrics',
            ),
          ),
        ),
      }),
    )
    .output(v.array(TeamMetricSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIDMetricsMax: t.procedure
    .input(
      v.object({
        teamID: v.string(),
        start: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description(
              'Unix timestamp for the end of the interval, in seconds, for which the metrics',
            ),
          ),
        ),
        metric: v.picklist(['concurrent_sandboxes', 'sandbox_start_rate']),
      }),
    )
    .output(MaxTeamMetricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
