import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        query: z.string().exactOptional(),
        scope: z.string().default('all').exactOptional(),
        sort: z.string().default('relevance').exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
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
    .input(z.object({ hub_id: z.string() }))
    .output(HubSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHubsHubId: t.procedure
    .input(
      z.object({
        hub_id: z.string(),
        title: z
          .string()
          .max(50)
          .meta({
            description:
              'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
            examples: ['Hub Title'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Description of the Box Hub.',
            examples: ['This is a description of the Box Hub.'],
          })
          .exactOptional(),
        is_ai_enabled: z
          .boolean()
          .meta({
            description: 'Indicates if AI features are enabled for the Box Hub.',
            examples: [true],
          })
          .exactOptional(),
        is_collaboration_restricted_to_enterprise: z
          .boolean()
          .meta({
            description: 'Indicates if collaboration is restricted to the enterprise.',
            examples: [true],
          })
          .exactOptional(),
        can_non_owners_invite: z
          .boolean()
          .meta({
            description: 'Indicates if non-owners can invite others to the Box Hub.',
            examples: [true],
          })
          .exactOptional(),
        can_shared_link_be_created: z
          .boolean()
          .meta({
            description: 'Indicates if a shared link can be created for the Box Hub.',
            examples: [true],
          })
          .exactOptional(),
        can_public_shared_link_be_created: z
          .boolean()
          .meta({
            description: 'Indicates if a public shared link can be created for the Box Hub.',
            examples: [true],
          })
          .exactOptional(),
        copy_hub_access: z
          .enum(['all', 'company', 'none'])
          .meta({
            description:
              'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
            examples: ['company'],
          })
          .exactOptional(),
      }),
    )
    .output(HubSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHubsHubId: t.procedure.input(z.object({ hub_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postHubsHubIdCopy: t.procedure
    .input(
      z.object({
        hub_id: z.string(),
        title: z
          .string()
          .max(50)
          .meta({
            description:
              'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
            examples: ['Hub Title'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Description of the Box Hub.',
            examples: ['This is a description of the Box Hub.'],
          })
          .exactOptional(),
        include_items: z
          .boolean()
          .meta({
            description:
              'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(HubSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubsHubIdManageItems: t.procedure
    .input(
      z.object({
        hub_id: z.string(),
        operations: z
          .array(HubItemOperationSchema)
          .meta({ description: 'List of operations to perform on Box Hub items.' })
          .exactOptional(),
      }),
    )
    .output(HubItemsManageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
