import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeManagedJobTemplateResponseSchema,
  ListManagedJobTemplatesResponseSchema,
} from '../components'

export const getManagedJobTemplatesTemplateName = os
  .route({
    method: 'GET',
    path: '/managed-job-templates/{templateName}',
    description: 'View details of a managed job template.',
    successDescription: 'Success',
  })
  .input(
    type({
      templateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'templateVersion?': type('string').and(/^[1-9]+.[0-9]+/),
    }),
  )
  .output(DescribeManagedJobTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManagedJobTemplates = os
  .route({
    method: 'GET',
    path: '/managed-job-templates',
    description: 'Returns a list of managed job templates.',
    successDescription: 'Success',
  })
  .input(
    type({
      'templateName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': type('string'),
    }),
  )
  .output(ListManagedJobTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
