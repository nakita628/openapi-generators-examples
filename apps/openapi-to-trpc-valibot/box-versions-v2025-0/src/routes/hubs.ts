import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  HubCreateRequestSchema,
  HubItemOperationSchema,
  HubItemsManageResponseSchema,
  HubSchema,
  HubsSchema,
} from '../components'

const t = initTRPC.create()

export const hubsRouter = t.router({
  getHubs: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        scope: v.optional(v.string(), 'all'),
        sort: v.optional(v.string(), 'relevance'),
        direction: v.optional(v.picklist(['ASC', 'DESC'])),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(HubsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubs: t.procedure
    .input(HubCreateRequestSchema)
    .output(HubSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubsHubId: t.procedure
    .input(v.object({ hub_id: v.string() }))
    .output(HubSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHubsHubId: t.procedure
    .input(
      v.object({
        hub_id: v.string(),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
            ),
            v.metadata({ examples: ['Hub Title'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the Box Hub.'),
            v.metadata({ examples: ['This is a description of the Box Hub.'] }),
          ),
        ),
        is_ai_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if AI features are enabled for the Box Hub.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_collaboration_restricted_to_enterprise: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if collaboration is restricted to the enterprise.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        can_non_owners_invite: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if non-owners can invite others to the Box Hub.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        can_shared_link_be_created: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if a shared link can be created for the Box Hub.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        can_public_shared_link_be_created: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if a public shared link can be created for the Box Hub.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        copy_hub_access: v.optional(
          v.pipe(
            v.picklist(['all', 'company', 'none']),
            v.description(
              'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
            ),
            v.metadata({ examples: ['company'] }),
          ),
        ),
      }),
    )
    .output(HubSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHubsHubId: t.procedure.input(v.object({ hub_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postHubsHubIdCopy: t.procedure
    .input(
      v.object({
        hub_id: v.string(),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
            ),
            v.metadata({ examples: ['Hub Title'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the Box Hub.'),
            v.metadata({ examples: ['This is a description of the Box Hub.'] }),
          ),
        ),
        include_items: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(HubSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubsHubIdManageItems: t.procedure
    .input(
      v.object({
        hub_id: v.string(),
        operations: v.optional(
          v.pipe(
            v.array(HubItemOperationSchema),
            v.description('List of operations to perform on Box Hub items.'),
          ),
        ),
      }),
    )
    .output(HubItemsManageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
