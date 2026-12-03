import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetArtifactUrlResultSchema } from '../components'

export const getArtifactsArtifactId = os
  .route({
    method: 'GET',
    path: '/artifacts/{artifactId}',
    description: ' Returns the artifact info that corresponds to an artifact id. ',
    successDescription: 'Success',
  })
  .input(
    type({
      artifactId: type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(GetArtifactUrlResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
