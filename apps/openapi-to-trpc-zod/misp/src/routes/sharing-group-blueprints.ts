import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FullSharingGroupBlueprintSchema,
  OrganisationIdSchema,
  SharingGroupBlueprintAddSchema,
  SharingGroupBlueprintEditSchema,
  SharingGroupIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const sharingGroupBlueprintsRouter = t.router({
  postSharingGroupBlueprintsAdd: t.procedure
    .input(SharingGroupBlueprintAddSchema)
    .output(z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId: t.procedure
    .input(z.object({ sharingGroupBlueprintId: z.xor([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['SharingGroupBlueprint deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['SharingGroupBlueprint deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupBlueprintsDetachSharingGroupBlueprintId: t.procedure
    .input(z.object({ sharingGroupBlueprintId: z.xor([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Sharing group detached.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Sharing group detached.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupBlueprintsEditSharingGroupBlueprintId: t.procedure
    .input(
      z.object({
        sharingGroupBlueprintId: z.xor([SharingGroupIdSchema, UUIDSchema]),
        SharingGroupBlueprint: SharingGroupBlueprintEditSchema.exactOptional(),
      }),
    )
    .output(z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupBlueprintsExecuteSharingGroupBlueprintId: t.procedure
    .input(z.object({ sharingGroupBlueprintId: z.xor([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            examples: [
              'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
            ],
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            examples: [
              'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
            ],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupBlueprintsIndex: t.procedure
    .output(
      z.array(z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupBlueprintsViewSharingGroupBlueprintId: t.procedure
    .input(z.object({ sharingGroupBlueprintId: z.xor([SharingGroupIdSchema, UUIDSchema]) }))
    .output(z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintId: t.procedure
    .input(z.object({ sharingGroupBlueprintId: z.xor([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      z.array(
        z.object({
          Organisation: z
            .object({
              id: OrganisationIdSchema.exactOptional(),
              uuid: UUIDSchema.exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Axiom'] })
                .exactOptional(),
              sector: z
                .string()
                .meta({ examples: ['Esports'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['Commercial'] })
                .exactOptional(),
              nationality: z
                .string()
                .meta({ examples: ['South Korea'] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
