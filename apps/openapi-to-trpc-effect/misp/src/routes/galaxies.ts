import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttributeIdSchema,
  DistributionLevelIdSchema,
  EventIdSchema,
  ExtendedGalaxySchema,
  GalaxyClusterSchema,
  GalaxyIdSchema,
  GalaxyMispFormatSchema,
  GalaxySchema,
  GalaxyValueSearchFilterSchema,
  ImportGalaxyClusterItemSchema,
  IsLocalSchema,
  TagCollectionIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const galaxiesRouter = t.router({
  getGalaxies: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ Galaxy: Schema.optionalKey(GalaxySchema) })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(GalaxyValueSearchFilterSchema) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ Galaxy: Schema.optionalKey(GalaxySchema) })),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGalaxiesViewGalaxyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtendedGalaxySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxiesUpdate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Present and `true` if the galaxies were successfully updated.',
            }),
          ),
          success: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Present and `true` if the galaxies were successfully updated.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Galaxies updated.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Galaxies updated.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/galaxies/update'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGalaxiesDeleteGalaxyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Present and `true` if the galaxy was successfully removed.',
            }),
          ),
          success: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Present and `true` if the galaxy was successfully removed.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Galaxy deleted'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Galaxy deleted'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/galaxies/delete'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxiesImport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(ImportGalaxyClusterItemSchema)))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Present and `true` if the galaxy was successfully imported.',
            }),
          ),
          success: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Present and `true` if the galaxy was successfully imported.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/galaxies/import'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxiesExportGalaxyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]),
          Galaxy: Schema.optionalKey(
            Schema.Struct({
              default: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                }),
              ),
              custom: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                }),
              ),
              distribution: Schema.optionalKey(
                Schema.Union([
                  DistributionLevelIdSchema,
                  Schema.Array(DistributionLevelIdSchema),
                ]).annotate({
                  description:
                    'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
                }),
              ),
              format: Schema.optionalKey(
                Schema.Literals(['default', 'misp-galaxy']).annotate({
                  description:
                    'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([Schema.Array(GalaxyClusterSchema), GalaxyMispFormatSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachTargetId: Schema.Union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
          attachTargetType: Schema.Literals(['event', 'attribute', 'tag_collection']),
          local: IsLocalSchema,
          Galaxy: Schema.optionalKey(
            Schema.Struct({
              target_id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'Target galaxy cluster to attach.',
                  jsonSchemaExamples: [1235],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Present and `true` if the galaxy cluster was successfully attached.',
            }),
          ),
          success: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Status message of the operation.',
              jsonSchemaExamples: ['Cluster attached.'],
            }),
          ),
          check_publish: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
