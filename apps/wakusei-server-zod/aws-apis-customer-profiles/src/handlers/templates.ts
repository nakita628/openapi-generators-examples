import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      TemplateId: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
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
    z.object({
      'next-token': z.string().min(1).max(1024).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
    }),
  )
  .output(ListProfileObjectTypeTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
