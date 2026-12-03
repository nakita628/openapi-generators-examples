import { os } from '@orpc/server'
import { ComponentVersionSchema } from '../components'

export const getReleasesAgentVersion = os
  .route({
    method: 'GET',
    path: '/releases/agent/version',
    tags: ['Public'],
    summary: 'Returns latest agent version',
    successDescription: 'component version',
  })
  .output(ComponentVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReleasesPlatformVersion = os
  .route({
    method: 'GET',
    path: '/releases/platform/version',
    tags: ['Public'],
    summary: 'Returns latest platform version',
    successDescription: 'component version',
  })
  .output(ComponentVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReleasesScannerVersion = os
  .route({
    method: 'GET',
    path: '/releases/scanner/version',
    tags: ['Public'],
    summary: 'Returns latest scanner version',
    successDescription: 'component version',
  })
  .output(ComponentVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
