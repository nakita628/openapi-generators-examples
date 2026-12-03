import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const partnerAccountsRouter = t.router({
  getPartnerAccounts: t.procedure
    .input(
      z.object({
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .int()
          .min(0)
          .max(250)
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
      }),
    )
    .output(ListPartnerAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartnerAccounts: t.procedure
    .input(
      z.object({
        Sidewalk: z
          .object({
            AmazonId: z
              .intersection(
                AmazonIdSchema,
                z.any().meta({ description: 'The Sidewalk Amazon ID.' }),
              )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartnerAccountsPartnerAccountIdPartnerType: t.procedure
    .input(z.object({ PartnerAccountId: z.string().max(256), partnerType: z.literal('Sidewalk') }))
    .output(GetPartnerAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePartnerAccountsPartnerAccountIdPartnerType: t.procedure
    .input(z.object({ PartnerAccountId: z.string().max(256), partnerType: z.literal('Sidewalk') }))
    .output(DisassociateAwsAccountFromPartnerAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPartnerAccountsPartnerAccountIdPartnerType: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
