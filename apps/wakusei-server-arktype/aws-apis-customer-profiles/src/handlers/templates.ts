import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GetProfileObjectTypeTemplateResponseSchema,
  ListProfileObjectTypeTemplatesResponseSchema,
} from '../components'

export const getTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/templates/{TemplateId}',
    description:
      '<p>Returns the template information for a specific object type.</p> <p>A template is a predefined ProfileObjectType, such as “Salesforce-Account” or “Salesforce-Contact.” When a user sends a ProfileObject, using the PutProfileObject API, with an ObjectTypeName that matches one of the TemplateIds, it uses the mappings from the template.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TemplateId: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(GetProfileObjectTypeTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplates = os
  .route({
    method: 'GET',
    path: '/templates',
    description: 'Lists all of the template information for object types.',
    successDescription: 'Success',
  })
  .input(
    type({
      'next-token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(ListProfileObjectTypeTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
