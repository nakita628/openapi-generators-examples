import { oc } from '@orpc/contract'
import { VersionV1VersionRequestSchema, VersionV1VersionResponseSchema } from './components'

export const contract = {
  postVersionV1VersionVersion: oc
    .route({
      method: 'POST',
      path: '/version.v1.Version/Version',
      tags: ['version.v1.Version'],
      summary: 'Version',
      successDescription: 'Success',
    })
    .input(VersionV1VersionRequestSchema)
    .output(VersionV1VersionResponseSchema),
}
