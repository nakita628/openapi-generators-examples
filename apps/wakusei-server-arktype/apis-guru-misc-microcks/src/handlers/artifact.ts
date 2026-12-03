import { os } from '@orpc/server'
import { type } from 'arktype'

export const postArtifactUpload = os
  .route({
    method: 'POST',
    path: '/artifact/upload',
    tags: ['job'],
    summary: 'Upload an artifact',
    description: 'Uploads an artifact to be imported by Microcks.',
    successStatus: 201,
    successDescription: 'Artifact was imported and Service found',
  })
  .input(
    type({
      mainArtifact: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
