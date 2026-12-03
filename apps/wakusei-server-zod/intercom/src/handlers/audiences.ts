import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AudienceListSchema,
  AudienceSchema,
  CreateAudienceRequestSchema,
  PredicateSchema,
} from '../components'

export const getAudiences = os
  .route({
    method: 'GET',
    path: '/audiences',
    tags: ['Audiences'],
    summary: 'List all audiences',
    description:
      'You can fetch a list of all audiences for the workspace.\n\nRequires the `read_audiences` or `read_write_audiences` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(50),
        )
        .exactOptional(),
    }),
  )
  .output(AudienceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAudiences = os
  .route({
    method: 'POST',
    path: '/audiences',
    tags: ['Audiences'],
    summary: 'Create an audience',
    description:
      'You can create a new audience by making a POST request to `https://api.intercom.io/audiences`.\n\nRequires the `read_write_audiences` OAuth scope.\n',
    successStatus: 201,
    successDescription: 'Audience created',
  })
  .input(CreateAudienceRequestSchema)
  .output(AudienceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAudiencesId = os
  .route({
    method: 'GET',
    path: '/audiences/{id}',
    tags: ['Audiences'],
    summary: 'Retrieve an audience',
    description:
      'You can fetch the details of a single audience by making a GET request to `https://api.intercom.io/audiences/{id}`.\n\nRequires the `read_audiences` or `read_write_audiences` OAuth scope.\n',
    successDescription: 'Audience found',
  })
  .input(z.object({ id: z.string() }))
  .output(AudienceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAudiencesId = os
  .route({
    method: 'PUT',
    path: '/audiences/{id}',
    tags: ['Audiences'],
    summary: 'Update an audience',
    description:
      'You can update the details of a single audience by making a PUT request to `https://api.intercom.io/audiences/{id}`.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\nRequires the `read_write_audiences` OAuth scope.\n',
    successDescription: 'Audience updated',
  })
  .input(
    z.object({
      id: z.string(),
      name: z
        .string()
        .meta({ description: 'The name of the audience.', examples: ['Enterprise Accounts'] })
        .exactOptional(),
      predicates: z
        .array(PredicateSchema)
        .meta({
          description: 'The predicates that define which contacts belong to the audience.',
          examples: [
            [
              {
                attribute: 'custom_attributes.plan',
                type: 'string',
                comparison: 'eq',
                value: 'enterprise',
              },
            ],
          ],
        })
        .exactOptional(),
      role_predicates: z
        .array(PredicateSchema)
        .meta({
          description:
            'Role-based predicates that further filter audience membership by contact role.',
          examples: [
            [
              {
                attribute: 'role',
                type: 'role',
                comparison: 'in',
                value: ['user_role', 'contact_role', 'visitor_role'],
              },
            ],
          ],
        })
        .exactOptional(),
    }),
  )
  .output(AudienceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAudiencesId = os
  .route({
    method: 'DELETE',
    path: '/audiences/{id}',
    tags: ['Audiences'],
    summary: 'Delete an audience',
    description:
      'You can delete a single audience by making a DELETE request to `https://api.intercom.io/audiences/{id}`.\n\nAn audience that is still used by other objects, such as a workflow, cannot be deleted.\n\nRequires the `read_write_audiences` OAuth scope.\n',
    successStatus: 204,
    successDescription: 'Audience deleted',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
