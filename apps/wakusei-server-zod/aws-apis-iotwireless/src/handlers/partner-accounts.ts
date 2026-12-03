import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z.string().max(4096).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(250),
        )
        .meta({ description: 'The maximum number of results to return in this operation.' })
        .exactOptional(),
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
    z.object({
      Sidewalk: z
        .object({
          AmazonId: z
            .intersection(AmazonIdSchema, z.any().meta({ description: 'The Sidewalk Amazon ID.' }))
            .exactOptional(),
          AppServerPrivateKey: z
            .intersection(
              AppServerPrivateKeySchema,
              z.any().meta({ description: 'The Sidewalk application server private key.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Information about a Sidewalk account.' }),
      ClientRequestToken: z
        .string()
        .regex(/^[a-zA-Z0-9-_]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
        })
        .exactOptional(),
      Tags: z
        .array(TagSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        })
        .exactOptional(),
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
  .input(z.object({ PartnerAccountId: z.string().max(256), partnerType: z.literal('Sidewalk') }))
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
  .input(z.object({ PartnerAccountId: z.string().max(256), partnerType: z.literal('Sidewalk') }))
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
    z.object({
      PartnerAccountId: z.string().max(256),
      partnerType: z.literal('Sidewalk'),
      Sidewalk: z
        .object({
          AppServerPrivateKey: z
            .intersection(
              AppServerPrivateKeySchema,
              z.any().meta({ description: 'The new Sidewalk application server private key.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Sidewalk update.' }),
    }),
  )
  .output(UpdatePartnerAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
