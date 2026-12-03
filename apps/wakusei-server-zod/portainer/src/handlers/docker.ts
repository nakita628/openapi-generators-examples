import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      environmentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      containerId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      environmentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      environmentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      withUsage: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(ImagesImageResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
