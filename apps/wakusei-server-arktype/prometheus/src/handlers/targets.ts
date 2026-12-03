import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'scrapePool?': type('string'), 'state?': type('string') }))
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
    type({
      'match_target?': type('string'),
      'metric?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
  .input(type({ scrapePool: type('string'), labels: type('string') }))
  .output(TargetRelabelStepsOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
