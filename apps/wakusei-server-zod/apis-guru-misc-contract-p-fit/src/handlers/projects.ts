import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ project_id: z.string() }))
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
  .input(z.object({ project_id: z.string() }))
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
    z.object({
      project_id: z.string(),
      default_document_type: z
        .string()
        .meta({ description: 'This format is chosen as fallback' })
        .exactOptional(),
      default_format: z
        .string()
        .meta({ description: 'This format is chosen as fallback' })
        .exactOptional(),
      formats: z
        .array(z.string().meta({ description: 'format IDs' }))
        .min(1)
        .exactOptional(),
      name: z.string().exactOptional(),
      split_into_sections: z.boolean().exactOptional(),
      sub_page_splitting: z.boolean().exactOptional(),
      timeout: z
        .int()
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
