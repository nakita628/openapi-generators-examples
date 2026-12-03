import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[tag]': z.string().exactOptional(),
      'filter[name]': z.string().exactOptional(),
      'filter[status]': z.string().exactOptional(),
      'filter[resource_id]': z.string().exactOptional(),
      'filter[sip_username]': z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(TelephonyCredentialSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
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
  .output(z.object({ data: TelephonyCredentialSchema.exactOptional() }))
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .array(
          z.object({
            amount: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            tag: z
              .string()
              .meta({ examples: ['a_tag'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: TelephonyCredentialSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: TelephonyCredentialSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      connection_id: z
        .string()
        .meta({
          description: 'Identifies the Credential Connection this credential is associated with.',
          examples: ['987654321'],
        })
        .exactOptional(),
      expires_at: z
        .string()
        .meta({
          description: 'ISO-8601 formatted date indicating when the credential will expire.',
          examples: ['2018-02-02T22:25:27.521Z'],
        })
        .exactOptional(),
      name: z.string().exactOptional(),
      tag: z
        .string()
        .meta({
          description:
            'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
          examples: ['some_tag'],
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TelephonyCredentialSchema.exactOptional() }))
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
  .input(z.object({ id: z.string(), action: z.enum(['activate', 'deactivate']) }))
  .output(z.object({ data: TelephonyCredentialSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
