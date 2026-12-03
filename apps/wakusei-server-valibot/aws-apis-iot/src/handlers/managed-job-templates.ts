import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      templateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      templateVersion: v.optional(v.pipe(v.string(), v.regex(/^[1-9]+.[0-9]+/))),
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
    v.object({
      templateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(ListManagedJobTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
