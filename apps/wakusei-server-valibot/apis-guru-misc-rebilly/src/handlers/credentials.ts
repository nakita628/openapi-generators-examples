import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(v.array(CredentialSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      _links: v.optional(
        v.pipe(
          v.pipe(v.array(v.union([SelfLinkSchema, CustomerLinkSchema])), v.minLength(1)),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      customerId: v.pipe(v.string(), v.description("The credential's customer ID.")),
      expiredTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description("The credential's expired time."),
        ),
      ),
      password: v.pipe(
        v.string(),
        v.description("The credential's password."),
        v.metadata({ writeOnly: true }),
      ),
      username: v.pipe(v.string(), v.description("Credential's username.")),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
