import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProjectRequestSchema, ProjectResponseSchema, ProjectSchema } from '../components'

export const getProjects = os
  .route({
    method: 'GET',
    path: '/projects/',
    tags: ['projects'],
    summary: 'Get user project list.',
    description: "This GET-Method lists the user's projects.",
  })
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
  .route({
    method: 'POST',
    path: '/projects/',
    tags: ['projects'],
    summary: 'Create a new project.',
    description: 'This POST-Method creates a new project.',
    successStatus: 201,
  })
  .input(ProjectRequestSchema)
  .output(ProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectNumber = os
  .route({
    method: 'GET',
    path: '/projects/{project_number}/',
    tags: ['projects'],
    summary: 'Get project details.',
    description: 'This GET-Method returns a specific project.',
  })
  .input(type({ project_number: type('string') }))
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
