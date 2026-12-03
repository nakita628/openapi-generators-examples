import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PaginationMetaSchema,
  TelephonyCredentialCreateRequestSchema,
  TelephonyCredentialSchema,
} from '../components'

export const getTelephonyCredentials = os
  .route({
    method: 'GET',
    path: '/telephony_credentials',
    tags: ['Credentials'],
    summary: 'List all credentials',
    description: 'List all On-demand Credentials.',
    successDescription: 'Successful response with multiple credentials',
  })
  .input(
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter[tag]?': type('string'),
      'filter[name]?': type('string'),
      'filter[status]?': type('string'),
      'filter[resource_id]?': type('string'),
      'filter[sip_username]?': type('string'),
    }),
  )
  .output(type({ 'data?': type(TelephonyCredentialSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTelephonyCredentials = os
  .route({
    method: 'POST',
    path: '/telephony_credentials',
    tags: ['Credentials'],
    summary: 'Create a credential',
    description: 'Create a credential.',
    successStatus: 201,
    successDescription: 'Successful response with details about a credential',
  })
  .input(TelephonyCredentialCreateRequestSchema)
  .output(type({ 'data?': TelephonyCredentialSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTelephonyCredentialsTags = os
  .route({
    method: 'GET',
    path: '/telephony_credentials/tags',
    tags: ['Credentials'],
    summary: 'List all tags',
    description: 'Returns a list of tags used on Credentials',
    successDescription: 'Successful response with multiple tags',
  })
  .input(
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(
    type({
      'data?': type(type({ 'amount?': 'number.integer', 'tag?': 'string' })).array(),
      'meta?': PaginationMetaSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTelephonyCredentialsId = os
  .route({
    method: 'GET',
    path: '/telephony_credentials/{id}',
    tags: ['Credentials'],
    summary: 'Get a credential',
    description: 'Get the details of an existing On-demand Credential.',
    successDescription: 'Successful response with details about a credential',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': TelephonyCredentialSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTelephonyCredentialsId = os
  .route({
    method: 'DELETE',
    path: '/telephony_credentials/{id}',
    tags: ['Credentials'],
    summary: 'Delete a credential',
    description: 'Delete an existing credential.',
    successDescription: 'Successful response with details about a credential',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': TelephonyCredentialSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTelephonyCredentialsId = os
  .route({
    method: 'PATCH',
    path: '/telephony_credentials/{id}',
    tags: ['Credentials'],
    summary: 'Update a credential',
    description: 'Update an existing credential.',
    successDescription: 'Successful response with details about a credential',
  })
  .input(
    type({
      id: type('string'),
      'connection_id?': type('string').describe(
        'Identifies the Credential Connection this credential is associated with.',
      ),
      'expires_at?': type('string').describe(
        'ISO-8601 formatted date indicating when the credential will expire.',
      ),
      'name?': type('string'),
      'tag?': type('string').describe(
        'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
      ),
    }),
  )
  .output(type({ 'data?': TelephonyCredentialSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTelephonyCredentialsIdActionsAction = os
  .route({
    method: 'POST',
    path: '/telephony_credentials/{id}/actions/{action}',
    tags: ['Credentials'],
    summary: 'Perform activate or deactivate action on provided Credential',
    description:
      'Perform activate or deactivate action on provided Credential. Activate action will change the status to active, making it possible to connect calls with the credential. Deactivate action will change the status to inactive, making it impossible to connect calls with the credential.',
    successDescription: 'Successful response with details about a credential',
  })
  .input(type({ id: type('string'), action: type("'activate' | 'deactivate'") }))
  .output(type({ 'data?': TelephonyCredentialSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTelephonyCredentialsIdToken = os
  .route({
    method: 'POST',
    path: '/telephony_credentials/{id}/token',
    tags: ['Access Tokens'],
    summary: 'Create an Access Token.',
    description: 'Create an Access Token (JWT) for the credential.',
    successStatus: 201,
    successDescription: 'JWT',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
