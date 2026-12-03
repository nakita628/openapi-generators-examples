import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TargetMetadataOutputBodySchema,
  TargetRelabelStepsOutputBodySchema,
  TargetsOutputBodySchema,
} from '../components'

const t = initTRPC.create()

export const targetsRouter = t.router({
  getTargets: t.procedure
    .input(z.object({ scrapePool: z.string().exactOptional(), state: z.string().exactOptional() }))
    .output(TargetsOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsMetadata: t.procedure
    .input(
      z.object({
        match_target: z.string().exactOptional(),
        metric: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(TargetMetadataOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsRelabelSteps: t.procedure
    .input(z.object({ scrapePool: z.string(), labels: z.string() }))
    .output(TargetRelabelStepsOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
