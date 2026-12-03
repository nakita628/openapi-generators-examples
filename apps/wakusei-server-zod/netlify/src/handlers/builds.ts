import { os } from '@orpc/server'
import * as z from 'zod'
import { BuildSchema } from '../components'

export const getBuildsBuildId = os
  .route({ method: 'GET', path: '/builds/{build_id}', tags: ['build'], summary: 'Get a build' })
  .input(z.object({ build_id: z.string() }))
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
  .input(z.object({ build_id: z.string() }))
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
    z.object({
      build_id: z.string(),
      buildbot_version: z.string().exactOptional(),
      build_version: z.string().exactOptional(),
      task_id: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
