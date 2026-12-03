import { os } from '@orpc/server'
import * as z from 'zod'
import { ProjectEntitySchema } from '../components'

export const getProjects = os
  .route({
    method: 'GET',
    path: '/projects',
    tags: ['projects'],
    summary: 'List Projects',
    description: 'List Projects',
    successDescription: 'A list of Projects objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ProjectEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
  .route({
    method: 'POST',
    path: '/projects',
    tags: ['projects'],
    summary: 'Create Project',
    description: 'Create Project',
    successStatus: 201,
    successDescription: 'The Projects object.',
  })
  .output(ProjectEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsId = os
  .route({
    method: 'GET',
    path: '/projects/{id}',
    tags: ['projects'],
    summary: 'Show Project',
    description: 'Show Project',
    successDescription: 'The Projects object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ProjectEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsId = os
  .route({
    method: 'DELETE',
    path: '/projects/{id}',
    tags: ['projects'],
    summary: 'Delete Project',
    description: 'Delete Project',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsId = os
  .route({
    method: 'PATCH',
    path: '/projects/{id}',
    tags: ['projects'],
    summary: 'Update Project',
    description: 'Update Project',
    successDescription: 'The Projects object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ProjectEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
