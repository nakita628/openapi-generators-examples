import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      mainArtifact: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
