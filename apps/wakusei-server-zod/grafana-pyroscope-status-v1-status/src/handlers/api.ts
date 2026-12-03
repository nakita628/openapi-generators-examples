import { os } from '@orpc/server'
import { GoogleApiHttpBodySchema, StatusV1GetBuildInfoResponseSchema } from '../components'

export const getApiV1StatusBuildinfo = os
  .route({
    method: 'GET',
    path: '/api/v1/status/buildinfo',
    tags: ['status.v1.StatusService'],
    summary: 'GetBuildInfo',
    description: 'Retrieve build information about the binary',
    successDescription: 'Success',
  })
  .output(StatusV1GetBuildInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1StatusConfig = os
  .route({
    method: 'GET',
    path: '/api/v1/status/config',
    tags: ['status.v1.StatusService'],
    summary: 'GetConfig',
    description: 'Retrieve the running config',
    successDescription: 'Success',
  })
  .output(GoogleApiHttpBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1StatusConfigDefault = os
  .route({
    method: 'GET',
    path: '/api/v1/status/config/default',
    tags: ['status.v1.StatusService'],
    summary: 'GetDefaultConfig',
    successDescription: 'Success',
  })
  .output(GoogleApiHttpBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1StatusConfigDiff = os
  .route({
    method: 'GET',
    path: '/api/v1/status/config/diff',
    tags: ['status.v1.StatusService'],
    summary: 'GetDiffConfig',
    description: 'Retrieve the diff config to the defaults',
    successDescription: 'Success',
  })
  .output(GoogleApiHttpBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
