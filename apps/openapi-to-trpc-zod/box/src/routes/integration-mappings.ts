import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FolderReferenceSchema,
  IntegrationMappingBoxItemSlackSchema,
  IntegrationMappingSchema,
  IntegrationMappingSlackCreateRequestSchema,
  IntegrationMappingSlackOptionsSchema,
  IntegrationMappingTeamsCreateRequestSchema,
  IntegrationMappingTeamsSchema,
  IntegrationMappingsSchema,
  IntegrationMappingsTeamsSchema,
} from '../components'

const t = initTRPC.create()

export const integrationMappingsRouter = t.router({
  getIntegrationMappingsSlack: t.procedure
    .input(
      z.object({
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
        partner_item_type: z.literal('channel').exactOptional(),
        partner_item_id: z.string().exactOptional(),
        box_item_id: z.string().exactOptional(),
        box_item_type: z.literal('folder').exactOptional(),
        is_manually_created: z.boolean().exactOptional(),
      }),
    )
    .output(IntegrationMappingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationMappingsSlack: t.procedure
    .input(IntegrationMappingSlackCreateRequestSchema)
    .output(IntegrationMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationMappingsSlackIntegrationMappingId: t.procedure
    .input(
      z.object({
        integration_mapping_id: z.string(),
        box_item: IntegrationMappingBoxItemSlackSchema.exactOptional(),
        options: IntegrationMappingSlackOptionsSchema.exactOptional(),
      }),
    )
    .output(IntegrationMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationMappingsSlackIntegrationMappingId: t.procedure
    .input(z.object({ integration_mapping_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationMappingsTeams: t.procedure
    .input(
      z.object({
        partner_item_type: z.enum(['channel', 'team']).exactOptional(),
        partner_item_id: z.string().exactOptional(),
        box_item_id: z.string().exactOptional(),
        box_item_type: z.literal('folder').exactOptional(),
      }),
    )
    .output(IntegrationMappingsTeamsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationMappingsTeams: t.procedure
    .input(IntegrationMappingTeamsCreateRequestSchema)
    .output(IntegrationMappingTeamsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationMappingsTeamsIntegrationMappingId: t.procedure
    .input(
      z.object({
        integration_mapping_id: z.string(),
        box_item: z
          .intersection(
            FolderReferenceSchema,
            z
              .any()
              .meta({
                description:
                  'The Box folder, to which the object from the partner app domain is mapped.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(IntegrationMappingTeamsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationMappingsTeamsIntegrationMappingId: t.procedure
    .input(z.object({ integration_mapping_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
