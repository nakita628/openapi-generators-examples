import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      environmentId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      containerId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      environmentId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      environmentId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'withUsage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(ImagesImageResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
