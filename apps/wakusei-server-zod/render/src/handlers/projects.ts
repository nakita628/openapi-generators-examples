import { os } from '@orpc/server'
import * as z from 'zod'
import { ProjectPOSTInputSchema, ProjectSchema, ProjectWithCursorSchema } from '../components'

export const getProjects = os
  .route({
    method: 'GET',
    path: '/projects',
    tags: ['Projects & Environments'],
    summary: 'List projects',
    description:
      'List projects matching the provided filters. If no filters are provided, all projects are returned.\n',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(ProjectWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
  .route({
    method: 'POST',
    path: '/projects',
    tags: ['Projects & Environments'],
    summary: 'Create project',
    description: 'Create a new project.\n',
    successStatus: 201,
  })
  .input(ProjectPOSTInputSchema)
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectId = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}',
    tags: ['Projects & Environments'],
    summary: 'Retrieve Project',
    description: 'Retrieve the project with the provided ID.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ projectId: z.string() }))
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectId = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}',
    tags: ['Projects & Environments'],
    summary: 'Delete project',
    description:
      "Delete the project with the provided ID.\n\nRequires _all_ of the project's environments to be empty (i.e., they must contain no services or other resources). Otherwise, deletion fails with a `409` response.\n\nTo delete a non-empty project, do one of the following:\n- First move or delete all contained services and other resources.\n- Delete the project in the [Render Dashboard](https://dashboard.render.com).\n",
    successStatus: 204,
    successDescription: 'Project deleted',
  })
  .input(z.object({ projectId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectId = os
  .route({
    method: 'PATCH',
    path: '/projects/{projectId}',
    tags: ['Projects & Environments'],
    summary: 'Update project',
    description:
      'Update the details of a project.\n\nTo update the details of a particular _environment_ in the project, instead use the [Update environment](https://api-docs.render.com/reference/update-environment) endpoint.\n',
    successDescription: 'Updated',
  })
  .input(z.object({ projectId: z.string(), name: z.string().exactOptional() }))
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
