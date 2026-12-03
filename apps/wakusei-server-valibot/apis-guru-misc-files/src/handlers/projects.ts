import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(ProjectEntitySchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ProjectEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
