import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(250),
          ),
          v.description('The maximum number of results to return in this operation.'),
        ),
      ),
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
    v.object({
      Sidewalk: v.pipe(
        v.partial(
          v.object({
            AmazonId: v.intersect([
              AmazonIdSchema,
              v.pipe(v.any(), v.description('The Sidewalk Amazon ID.')),
            ]),
            AppServerPrivateKey: v.intersect([
              AppServerPrivateKeySchema,
              v.pipe(v.any(), v.description('The Sidewalk application server private key.')),
            ]),
          }),
        ),
        v.description('Information about a Sidewalk account.'),
      ),
      ClientRequestToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
          v.description(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        ),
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
    v.object({
      PartnerAccountId: v.pipe(v.string(), v.maxCodePoints(256)),
      partnerType: v.literal('Sidewalk'),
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
    v.object({
      PartnerAccountId: v.pipe(v.string(), v.maxCodePoints(256)),
      partnerType: v.literal('Sidewalk'),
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
    v.object({
      PartnerAccountId: v.pipe(v.string(), v.maxCodePoints(256)),
      partnerType: v.literal('Sidewalk'),
      Sidewalk: v.pipe(
        v.partial(
          v.object({
            AppServerPrivateKey: v.intersect([
              AppServerPrivateKeySchema,
              v.pipe(v.any(), v.description('The new Sidewalk application server private key.')),
            ]),
          }),
        ),
        v.description('Sidewalk update.'),
      ),
    }),
  )
  .output(UpdatePartnerAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
