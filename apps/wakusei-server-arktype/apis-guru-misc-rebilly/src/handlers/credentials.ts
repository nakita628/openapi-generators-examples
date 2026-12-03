import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(CredentialSchema).array())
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      '_links?': type(type(type(SelfLinkSchema).or(CustomerLinkSchema)).array())
        .and(type('unknown[] >= 1'))
        .describe('The links related to resource.'),
      customerId: type('string').describe("The credential's customer ID."),
      'expiredTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe("The credential's expired time."),
      password: type('string').describe("The credential's password."),
      username: type('string').describe("Credential's username."),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
