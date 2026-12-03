import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'name?': type('string').describe('The name of the audience.'),
      'predicates?': type(PredicateSchema)
        .array()
        .describe('The predicates that define which contacts belong to the audience.'),
      'role_predicates?': type(PredicateSchema)
        .array()
        .describe('Role-based predicates that further filter audience membership by contact role.'),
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
