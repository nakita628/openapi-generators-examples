import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BiddingFunctionSchema, ListBiddingFunctionsResponseSchema } from '../components'

const t = initTRPC.create()

export const v1alphaRouter = t.router({
  postV1alphaNameActivate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(BiddingFunctionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alphaNameArchive: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(BiddingFunctionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alphaParentBiddingFunctions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListBiddingFunctionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alphaParentBiddingFunctions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        biddingFunction: v.optional(
          v.pipe(
            v.string(),
            v.description('The raw Javascript source code of the bidding function.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the bidding function that must follow the pattern: `bidders/{bidder_account_id}/biddingFunctions/{bidding_function_name}`.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED']),
            v.description('Output only. The state of the bidding function.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'FUNCTION_TYPE_UNSPECIFIED',
              'TURTLEDOVE_SIMULATION_BIDDING_FUNCTION',
              'FLEDGE_BIDDING_FUNCTION',
            ]),
            v.description('The type of the bidding function to be created.'),
          ),
        ),
      }),
    )
    .output(BiddingFunctionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
