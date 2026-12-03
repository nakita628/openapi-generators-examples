import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      TemplateId: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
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
    v.object({
      'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
    }),
  )
  .output(ListProfileObjectTypeTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
