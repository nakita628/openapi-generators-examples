import { os } from '@orpc/server'
import * as z from 'zod'
import { GetArtifactUrlResultSchema } from '../components'

export const getArtifactsArtifactId = os
  .route({
    method: 'GET',
    path: '/artifacts/{artifactId}',
    description: ' Returns the artifact info that corresponds to an artifact id. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      artifactId: z
        .string()
        .regex(/\(\?s\).*/)
        .max(255),
    }),
  )
  .output(GetArtifactUrlResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
