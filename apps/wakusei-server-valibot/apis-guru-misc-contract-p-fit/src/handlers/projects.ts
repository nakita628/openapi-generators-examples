import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProjectModelPostSchema } from '../components'

export const getProjects = os
  .route({
    method: 'GET',
    path: '/projects',
    tags: ['projects'],
    summary: 'Get the list of projects',
    description:
      'Return the list of projects in the organization\n\n\n**Deprecated**: default_format',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
  .route({
    method: 'POST',
    path: '/projects',
    tags: ['projects'],
    summary: 'Create a project',
    description:
      'Simply create a new project\n\n**Deprecated**: default_format\n\n**Permission required:** create_inbox',
    successStatus: 201,
  })
  .input(ProjectModelPostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectId = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}',
    tags: ['projects'],
    summary: 'Get project attributes',
    description: 'Get the attributes of the given project\n\n\n**Deprecated**: default_format',
  })
  .input(v.object({ project_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectId = os
  .route({
    method: 'DELETE',
    path: '/projects/{project_id}',
    tags: ['projects'],
    summary: 'Delete project',
    description:
      'Delete the given project.\n\n**WARNING** This will completely remove the project, this is not recoverable\n\n**Permission required:** edit_format_settings',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ project_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectId = os
  .route({
    method: 'PATCH',
    path: '/projects/{project_id}',
    tags: ['projects'],
    summary: 'Update project',
    description:
      'Update the project attributes with the provided arguments\n\n\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings',
  })
  .input(
    v.object({
      project_id: v.string(),
      default_document_type: v.optional(
        v.pipe(v.string(), v.description('This format is chosen as fallback')),
      ),
      default_format: v.optional(
        v.pipe(v.string(), v.description('This format is chosen as fallback')),
      ),
      formats: v.optional(
        v.pipe(v.array(v.pipe(v.string(), v.description('format IDs'))), v.minLength(1)),
      ),
      name: v.optional(v.string()),
      split_into_sections: v.optional(v.boolean()),
      sub_page_splitting: v.optional(v.boolean()),
      timeout: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
