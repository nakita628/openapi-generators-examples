import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      templateName: z.string().min(1).max(64),
      templateVersion: z
        .string()
        .regex(/^[1-9]+.[0-9]+/)
        .exactOptional(),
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
    z.object({
      templateName: z.string().min(1).max(64).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListManagedJobTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
