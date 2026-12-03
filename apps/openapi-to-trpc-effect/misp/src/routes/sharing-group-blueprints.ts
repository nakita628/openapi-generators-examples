import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(SharingGroupBlueprintAddSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SharingGroupBlueprint: Schema.optionalKey(FullSharingGroupBlueprintSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['SharingGroupBlueprint deleted.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['SharingGroupBlueprint deleted.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['/sharing_group_blueprints/<remaining_url_requested>'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupBlueprintsDetachSharingGroupBlueprintId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Sharing group detached.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Sharing group detached.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['/sharing_group_blueprints/<remaining_url_requested>'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupBlueprintsEditSharingGroupBlueprintId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
          SharingGroupBlueprint: Schema.optionalKey(SharingGroupBlueprintEditSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SharingGroupBlueprint: Schema.optionalKey(FullSharingGroupBlueprintSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupBlueprintsExecuteSharingGroupBlueprintId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          name: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
              ],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
              ],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['/sharing_group_blueprints/<remaining_url_requested>'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupBlueprintsIndex: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            SharingGroupBlueprint: Schema.optionalKey(FullSharingGroupBlueprintSchema),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupBlueprintsViewSharingGroupBlueprintId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SharingGroupBlueprint: Schema.optionalKey(FullSharingGroupBlueprintSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Organisation: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(OrganisationIdSchema),
                uuid: Schema.optionalKey(UUIDSchema),
                name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Axiom'] })),
                sector: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Esports'] }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Commercial'] }),
                ),
                nationality: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['South Korea'] }),
                ),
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
