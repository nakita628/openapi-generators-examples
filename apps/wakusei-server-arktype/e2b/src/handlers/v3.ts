import { os } from '@orpc/server'
import { TemplateBuildRequestV3Schema, TemplateRequestResponseV3Schema } from '../components'

export const postV3Templates = os
  .route({
    method: 'POST',
    path: '/v3/templates',
    tags: ['templates'],
    summary: 'Create template (v3)',
    description: 'Create a new template.',
    successStatus: 202,
    successDescription: 'The build was requested successfully',
  })
  .input(TemplateBuildRequestV3Schema)
  .output(TemplateRequestResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
