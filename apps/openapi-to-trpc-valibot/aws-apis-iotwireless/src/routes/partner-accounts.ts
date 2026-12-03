import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const partnerAccountsRouter = t.router({
  getPartnerAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(250)),
            v.description('The maximum number of results to return in this operation.'),
          ),
        }),
      ),
    )
    .output(ListPartnerAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartnerAccounts: t.procedure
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
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartnerAccountsPartnerAccountIdPartnerType: t.procedure
    .input(
      v.object({
        PartnerAccountId: v.pipe(v.string(), v.maxCodePoints(256)),
        partnerType: v.literal('Sidewalk'),
      }),
    )
    .output(GetPartnerAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePartnerAccountsPartnerAccountIdPartnerType: t.procedure
    .input(
      v.object({
        PartnerAccountId: v.pipe(v.string(), v.maxCodePoints(256)),
        partnerType: v.literal('Sidewalk'),
      }),
    )
    .output(DisassociateAwsAccountFromPartnerAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPartnerAccountsPartnerAccountIdPartnerType: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
