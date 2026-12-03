import { os } from '@orpc/server'
import { VersionV1VersionRequestSchema, VersionV1VersionResponseSchema } from '../components'

export const postVersionV1VersionVersion = os
  .route({
    method: 'POST',
    path: '/version.v1.Version/Version',
    tags: ['version.v1.Version'],
    summary: 'Version',
    successDescription: 'Success',
  })
  .input(VersionV1VersionRequestSchema)
  .output(VersionV1VersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
