import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ContainersContainerGpusResponseSchema,
  DockerDashboardResponseSchema,
  ImagesImageResponseSchema,
} from '../components'

export const getDockerEnvironmentIdContainersContainerIdGpus = os
  .route({
    method: 'GET',
    path: '/docker/{environmentId}/containers/{containerId}/gpus',
    tags: ['docker'],
    summary: 'Fetch container gpus data',
    description: '**Access policy**:',
    successDescription: 'Success',
  })
  .input(
    v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      containerId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ContainersContainerGpusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDockerEnvironmentIdDashboard = os
  .route({
    method: 'GET',
    path: '/docker/{environmentId}/dashboard',
    tags: ['docker'],
    summary: 'Get counters for the dashboard',
    description: '**Access policy**: restricted',
    successDescription: 'Success',
  })
  .input(
    v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(DockerDashboardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDockerEnvironmentIdImages = os
  .route({
    method: 'GET',
    path: '/docker/{environmentId}/images',
    tags: ['docker'],
    summary: 'Fetch images',
    description: '**Access policy**:',
    successDescription: 'Success',
  })
  .input(
    v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      withUsage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(ImagesImageResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
