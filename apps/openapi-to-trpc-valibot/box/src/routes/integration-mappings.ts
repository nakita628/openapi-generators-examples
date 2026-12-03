import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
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
          partner_item_type: v.literal('channel'),
          partner_item_id: v.string(),
          box_item_id: v.string(),
          box_item_type: v.literal('folder'),
          is_manually_created: v.boolean(),
        }),
      ),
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
      v.object({
        integration_mapping_id: v.string(),
        box_item: v.optional(IntegrationMappingBoxItemSlackSchema),
        options: v.optional(IntegrationMappingSlackOptionsSchema),
      }),
    )
    .output(IntegrationMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationMappingsSlackIntegrationMappingId: t.procedure
    .input(v.object({ integration_mapping_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationMappingsTeams: t.procedure
    .input(
      v.partial(
        v.object({
          partner_item_type: v.picklist(['channel', 'team']),
          partner_item_id: v.string(),
          box_item_id: v.string(),
          box_item_type: v.literal('folder'),
        }),
      ),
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
      v.object({
        integration_mapping_id: v.string(),
        box_item: v.optional(
          v.intersect([
            FolderReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Box folder, to which the object from the partner app domain is mapped.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(IntegrationMappingTeamsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationMappingsTeamsIntegrationMappingId: t.procedure
    .input(v.object({ integration_mapping_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
