import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExtendedGalaxyClusterSchema,
  GalaxyClusterIdSchema,
  GalaxyClusterSchema,
  GalaxyIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const galaxyClustersRouter = t.router({
  postGalaxyClustersAddGalaxyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]),
          body: GalaxyClusterSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ GalaxyCluster: Schema.optionalKey(GalaxyClusterSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGalaxyClustersEditGalaxyClusterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]),
          body: GalaxyClusterSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ GalaxyCluster: Schema.optionalKey(GalaxyClusterSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGalaxyClustersIndexGalaxyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ GalaxyCluster: Schema.optionalKey(GalaxyClusterSchema) })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersIndexGalaxyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]),
          context: Schema.optionalKey(Schema.Literals(['all', 'default', 'org', 'deleted'])),
          searchall: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
              jsonSchemaExamples: ['botnet'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ GalaxyCluster: Schema.optionalKey(GalaxyClusterSchema) })),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGalaxyClustersViewGalaxyClusterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ GalaxyCluster: Schema.optionalKey(ExtendedGalaxyClusterSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersPublishGalaxyClusterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersUnpublishGalaxyClusterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['GalaxyCluster unpublished'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['GalaxyCluster unpublished'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/galaxy_clusters/publish/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersDeleteGalaxyClusterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Galaxy cluster successfully soft deleted.'],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Galaxy cluster successfully soft deleted.'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/galaxy_clusters/delete/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersRestoreGalaxyClusterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['GalaxyCluster restored'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['GalaxyCluster restored'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/galaxy_clusters/restore/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
