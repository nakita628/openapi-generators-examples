import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ mainArtifact: z.stringbool() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
