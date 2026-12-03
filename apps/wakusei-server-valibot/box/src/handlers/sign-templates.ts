import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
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
  .input(v.object({ template_id: v.string() }))
  .output(SignTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
