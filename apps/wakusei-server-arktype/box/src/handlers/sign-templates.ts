import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
  .input(type({ template_id: type('string') }))
  .output(SignTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
