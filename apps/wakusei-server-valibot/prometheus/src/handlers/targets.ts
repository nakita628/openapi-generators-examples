import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  TargetMetadataOutputBodySchema,
  TargetRelabelStepsOutputBodySchema,
  TargetsOutputBodySchema,
} from '../components'

export const getTargets = os
  .route({
    method: 'GET',
    path: '/targets',
    tags: ['targets'],
    summary: 'Get targets',
    successDescription: 'Target discovery information retrieved successfully.',
  })
  .input(v.object({ scrapePool: v.optional(v.string()), state: v.optional(v.string()) }))
  .output(TargetsOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsMetadata = os
  .route({
    method: 'GET',
    path: '/targets/metadata',
    tags: ['targets'],
    summary: 'Get targets metadata',
    successDescription: 'Target metadata retrieved successfully.',
  })
  .input(
    v.object({
      match_target: v.optional(v.string()),
      metric: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(TargetMetadataOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsRelabelSteps = os
  .route({
    method: 'GET',
    path: '/targets/relabel_steps',
    tags: ['targets'],
    summary: 'Get targets relabel steps',
    successDescription: 'Relabel steps retrieved successfully.',
  })
  .input(v.object({ scrapePool: v.string(), labels: v.string() }))
  .output(TargetRelabelStepsOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
