import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  TargetMetadataOutputBodySchema,
  TargetRelabelStepsOutputBodySchema,
  TargetsOutputBodySchema,
} from '../components'

const t = initTRPC.create()

export const targetsRouter = t.router({
  getTargets: t.procedure
    .input(v.partial(v.object({ scrapePool: v.string(), state: v.string() })))
    .output(TargetsOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsMetadata: t.procedure
    .input(
      v.partial(
        v.object({
          match_target: v.string(),
          metric: v.string(),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    )
    .output(TargetMetadataOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsRelabelSteps: t.procedure
    .input(v.object({ scrapePool: v.string(), labels: v.string() }))
    .output(TargetRelabelStepsOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
