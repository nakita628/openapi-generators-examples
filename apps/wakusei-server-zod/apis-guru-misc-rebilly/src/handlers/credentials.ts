import { os } from '@orpc/server'
import * as z from 'zod'
import { CredentialSchema, CustomerLinkSchema, SelfLinkSchema } from '../components'

export const getCredentials = os
  .route({
    method: 'GET',
    path: '/credentials',
    tags: ['Customer Authentication'],
    summary: 'Retrieve a list of credentials',
    description: 'Retrieve a list of credentials.\n',
    successDescription: 'A list of Credentials was retrieved successfully.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(CredentialSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCredentials = os
  .route({
    method: 'POST',
    path: '/credentials',
    tags: ['Customer Authentication'],
    summary: 'Create a credential',
    description: 'Create a credential.\n',
    successStatus: 201,
    successDescription: 'Credential was created.',
  })
  .input(CredentialSchema)
  .output(CredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCredentialsId = os
  .route({
    method: 'GET',
    path: '/credentials/{id}',
    tags: ['Customer Authentication'],
    summary: 'Retrieve a credential',
    description: 'Retrieve a credential with specified identifier string.\n',
    successDescription: 'Credential was retrieved successfully.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(CredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCredentialsId = os
  .route({
    method: 'PUT',
    path: '/credentials/{id}',
    tags: ['Customer Authentication'],
    summary: 'Create or update a credential with predefined ID',
    description: 'Create or update a credential with predefined identifier string.\n',
    successDescription: 'Credential was updated.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      _links: z
        .array(z.union([SelfLinkSchema, CustomerLinkSchema]))
        .min(1)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      customerId: z.string().meta({ description: "The credential's customer ID." }),
      expiredTime: z.iso
        .datetime({ offset: true })
        .meta({ description: "The credential's expired time." })
        .exactOptional(),
      password: z.string().meta({ description: "The credential's password.", writeOnly: true }),
      username: z.string().meta({ description: "Credential's username." }),
    }),
  )
  .output(CredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCredentialsId = os
  .route({
    method: 'DELETE',
    path: '/credentials/{id}',
    tags: ['Customer Authentication'],
    summary: 'Delete a credential',
    description: 'Delete a credential with predefined identifier string.\n',
    successStatus: 204,
    successDescription: 'Credential was deleted.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
