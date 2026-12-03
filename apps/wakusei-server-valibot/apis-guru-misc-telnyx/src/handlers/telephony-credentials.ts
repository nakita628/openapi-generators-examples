import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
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
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      'filter[tag]': v.optional(v.string()),
      'filter[name]': v.optional(v.string()),
      'filter[status]': v.optional(v.string()),
      'filter[resource_id]': v.optional(v.string()),
      'filter[sip_username]': v.optional(v.string()),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(TelephonyCredentialSchema), meta: PaginationMetaSchema })),
  )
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
  .output(v.partial(v.object({ data: TelephonyCredentialSchema })))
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
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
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
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              tag: v.pipe(v.string(), v.metadata({ examples: ['a_tag'] })),
            }),
          ),
        ),
        meta: PaginationMetaSchema,
      }),
    ),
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: TelephonyCredentialSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: TelephonyCredentialSchema })))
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
    v.object({
      id: v.string(),
      connection_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Identifies the Credential Connection this credential is associated with.'),
          v.metadata({ examples: ['987654321'] }),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.string(),
          v.description('ISO-8601 formatted date indicating when the credential will expire.'),
          v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
        ),
      ),
      name: v.optional(v.string()),
      tag: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
          ),
          v.metadata({ examples: ['some_tag'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: TelephonyCredentialSchema })))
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
  .input(v.object({ id: v.string(), action: v.picklist(['activate', 'deactivate']) }))
  .output(v.partial(v.object({ data: TelephonyCredentialSchema })))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
