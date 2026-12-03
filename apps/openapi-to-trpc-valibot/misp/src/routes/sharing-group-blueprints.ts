import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .output(v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId: t.procedure
    .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['SharingGroupBlueprint deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['SharingGroupBlueprint deleted.'] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupBlueprintsDetachSharingGroupBlueprintId: t.procedure
    .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Sharing group detached.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Sharing group detached.'] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupBlueprintsEditSharingGroupBlueprintId: t.procedure
    .input(
      v.object({
        sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]),
        SharingGroupBlueprint: v.optional(SharingGroupBlueprintEditSchema),
      }),
    )
    .output(v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupBlueprintsExecuteSharingGroupBlueprintId: t.procedure
    .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          name: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
              ],
            }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
              ],
            }),
          ),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupBlueprintsIndex: t.procedure
    .output(
      v.array(v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema }))),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupBlueprintsViewSharingGroupBlueprintId: t.procedure
    .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintId: t.procedure
    .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
    .output(
      v.array(
        v.partial(
          v.object({
            Organisation: v.partial(
              v.object({
                id: OrganisationIdSchema,
                uuid: UUIDSchema,
                name: v.pipe(v.string(), v.metadata({ examples: ['Axiom'] })),
                sector: v.pipe(v.string(), v.metadata({ examples: ['Esports'] })),
                type: v.pipe(v.string(), v.metadata({ examples: ['Commercial'] })),
                nationality: v.pipe(v.string(), v.metadata({ examples: ['South Korea'] })),
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
