import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(ProjectEntitySchema).array())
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ProjectEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
