import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetArtifactUrlResultSchema } from '../components'

export const getArtifactsArtifactId = os
  .route({
    method: 'GET',
    path: '/artifacts/{artifactId}',
    description: ' Returns the artifact info that corresponds to an artifact id. ',
    successDescription: 'Success',
  })
  .input(v.object({ artifactId: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)) }))
  .output(GetArtifactUrlResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
