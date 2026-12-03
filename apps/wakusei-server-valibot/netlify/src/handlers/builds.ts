import { os } from '@orpc/server'
import * as v from 'valibot'
import { BuildSchema } from '../components'

export const getBuildsBuildId = os
  .route({ method: 'GET', path: '/builds/{build_id}', tags: ['build'], summary: 'Get a build' })
  .input(v.object({ build_id: v.string() }))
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
  .input(v.object({ build_id: v.string() }))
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
    v.object({
      build_id: v.string(),
      buildbot_version: v.optional(v.string()),
      build_version: v.optional(v.string()),
      task_id: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
