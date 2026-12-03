import { os } from '@orpc/server'
import * as z from 'zod'
import { SignTemplateSchema, SignTemplatesSchema } from '../components'

export const getSignTemplates = os
  .route({
    method: 'GET',
    path: '/sign_templates',
    tags: ['Box Sign templates'],
    summary: 'List Box Sign templates',
    description: 'Gets Box Sign templates created by a user.',
    successDescription: 'Returns a collection of templates.',
  })
  .input(
    z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(SignTemplatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSignTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/sign_templates/{template_id}',
    tags: ['Box Sign templates'],
    summary: 'Get Box Sign template by ID',
    description: 'Fetches details of a specific Box Sign template.',
    successDescription: 'Returns details of a template.',
  })
  .input(z.object({ template_id: z.string() }))
  .output(SignTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
