import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ scrapePool: z.string().exactOptional(), state: z.string().exactOptional() }))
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
    z.object({
      match_target: z.string().exactOptional(),
      metric: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
  .input(z.object({ scrapePool: z.string(), labels: z.string() }))
  .output(TargetRelabelStepsOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
