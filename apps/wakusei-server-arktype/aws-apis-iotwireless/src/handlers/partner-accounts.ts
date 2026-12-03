import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AmazonIdSchema,
  AppServerPrivateKeySchema,
  AssociateAwsAccountWithPartnerAccountResponseSchema,
  DisassociateAwsAccountFromPartnerAccountResponseSchema,
  GetPartnerAccountResponseSchema,
  ListPartnerAccountsResponseSchema,
  TagSchema,
  UpdatePartnerAccountResponseSchema,
} from '../components'

export const getPartnerAccounts = os
  .route({
    method: 'GET',
    path: '/partner-accounts',
    description: 'Lists the partner accounts associated with your AWS account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 250')
        .describe('The maximum number of results to return in this operation.'),
    }),
  )
  .output(ListPartnerAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPartnerAccounts = os
  .route({
    method: 'POST',
    path: '/partner-accounts',
    description: 'Associates a partner account with your AWS account.',
    successDescription: 'Success',
  })
  .input(
    type({
      Sidewalk: type({
        'AmazonId?': type(AmazonIdSchema).and(type('unknown').describe('The Sidewalk Amazon ID.')),
        'AppServerPrivateKey?': type(AppServerPrivateKeySchema).and(
          type('unknown').describe('The Sidewalk application server private key.'),
        ),
      }).describe('Information about a Sidewalk account.'),
      'ClientRequestToken?': type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
        ),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        ),
    }),
  )
  .output(AssociateAwsAccountWithPartnerAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPartnerAccountsPartnerAccountIdPartnerType = os
  .route({
    method: 'GET',
    path: '/partner-accounts/{PartnerAccountId}#partnerType',
    description:
      'Gets information about a partner account. If <code>PartnerAccountId</code> and <code>PartnerType</code> are <code>null</code>, returns all partner accounts.',
    successDescription: 'Success',
  })
  .input(
    type({
      PartnerAccountId: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      partnerType: type("'Sidewalk'"),
    }),
  )
  .output(GetPartnerAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePartnerAccountsPartnerAccountIdPartnerType = os
  .route({
    method: 'DELETE',
    path: '/partner-accounts/{PartnerAccountId}#partnerType',
    description:
      'Disassociates your AWS account from a partner account. If <code>PartnerAccountId</code> and <code>PartnerType</code> are <code>null</code>, disassociates your AWS account from all partner accounts.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      PartnerAccountId: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      partnerType: type("'Sidewalk'"),
    }),
  )
  .output(DisassociateAwsAccountFromPartnerAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPartnerAccountsPartnerAccountIdPartnerType = os
  .route({
    method: 'PATCH',
    path: '/partner-accounts/{PartnerAccountId}#partnerType',
    description: 'Updates properties of a partner account.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      PartnerAccountId: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      partnerType: type("'Sidewalk'"),
      Sidewalk: type({
        'AppServerPrivateKey?': type(AppServerPrivateKeySchema).and(
          type('unknown').describe('The new Sidewalk application server private key.'),
        ),
      }).describe('Sidewalk update.'),
    }),
  )
  .output(UpdatePartnerAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
