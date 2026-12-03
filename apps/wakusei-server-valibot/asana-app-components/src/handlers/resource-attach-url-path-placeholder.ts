import { os } from '@orpc/server'
import { AttachResourceRequestSchema, AttachedResourceResponseSchema } from '../components'

export const postResourceAttachUrlPathPlaceholder = os
  .route({
    method: 'POST',
    path: '/resource_attach_url_path_placeholder',
    tags: ['Lookups'],
    summary: 'Attach resource',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nWhen the user attaches a resource URL to a task, Asana will make a signed request to the specified `resource_attach_url` in the app configuration. Information about the attached resource should be included in the response.',
    successDescription: 'Successfully attached the resource to the given object.',
  })
  .input(AttachResourceRequestSchema)
  .output(AttachedResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
