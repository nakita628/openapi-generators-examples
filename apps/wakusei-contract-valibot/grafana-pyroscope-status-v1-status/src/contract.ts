import { oc } from '@orpc/contract'
import { GoogleApiHttpBodySchema, StatusV1GetBuildInfoResponseSchema } from './components'

export const contract = {
  getApiV1StatusBuildinfo: oc
    .route({
      method: 'GET',
      path: '/api/v1/status/buildinfo',
      tags: ['status.v1.StatusService'],
      summary: 'GetBuildInfo',
      description: 'Retrieve build information about the binary',
      successDescription: 'Success',
    })
    .output(StatusV1GetBuildInfoResponseSchema),
  getApiV1StatusConfig: oc
    .route({
      method: 'GET',
      path: '/api/v1/status/config',
      tags: ['status.v1.StatusService'],
      summary: 'GetConfig',
      description: 'Retrieve the running config',
      successDescription: 'Success',
    })
    .output(GoogleApiHttpBodySchema),
  getApiV1StatusConfigDefault: oc
    .route({
      method: 'GET',
      path: '/api/v1/status/config/default',
      tags: ['status.v1.StatusService'],
      summary: 'GetDefaultConfig',
      successDescription: 'Success',
    })
    .output(GoogleApiHttpBodySchema),
  getApiV1StatusConfigDiff: oc
    .route({
      method: 'GET',
      path: '/api/v1/status/config/diff',
      tags: ['status.v1.StatusService'],
      summary: 'GetDiffConfig',
      description: 'Retrieve the diff config to the defaults',
      successDescription: 'Success',
    })
    .output(GoogleApiHttpBodySchema),
}
