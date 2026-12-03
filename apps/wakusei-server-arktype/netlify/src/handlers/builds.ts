import { os } from '@orpc/server'
import { type } from 'arktype'
import { BuildSchema } from '../components'

export const getBuildsBuildId = os
  .route({ method: 'GET', path: '/builds/{build_id}', tags: ['build'], summary: 'Get a build' })
  .input(type({ build_id: type('string') }))
  .output(BuildSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBuildsBuildIdLog = os
  .route({
    method: 'POST',
    path: '/builds/{build_id}/log',
    tags: ['buildLogMsg'],
    summary: 'Add a message to a build log',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ build_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBuildsBuildIdStart = os
  .route({
    method: 'POST',
    path: '/builds/{build_id}/start',
    tags: ['build'],
    summary: 'Mark a build as started',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      build_id: type('string'),
      'buildbot_version?': type('string'),
      'build_version?': type('string'),
      'task_id?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
