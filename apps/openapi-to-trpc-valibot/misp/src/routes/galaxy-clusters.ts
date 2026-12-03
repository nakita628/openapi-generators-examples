import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]), body: GalaxyClusterSchema }))
    .output(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGalaxyClustersEditGalaxyClusterId: t.procedure
    .input(
      v.object({
        galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]),
        body: GalaxyClusterSchema,
      }),
    )
    .output(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGalaxyClustersIndexGalaxyId: t.procedure
    .input(v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }))
    .output(v.array(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema }))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersIndexGalaxyId: t.procedure
    .input(
      v.object({
        galaxyId: v.union([GalaxyIdSchema, UUIDSchema]),
        context: v.optional(v.picklist(['all', 'default', 'org', 'deleted'])),
        searchall: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
            ),
            v.metadata({ examples: ['botnet'] }),
          ),
        ),
      }),
    )
    .output(v.array(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema }))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGalaxyClustersViewGalaxyClusterId: t.procedure
    .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ GalaxyCluster: ExtendedGalaxyClusterSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersPublishGalaxyClusterId: t.procedure
    .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          message: v.pipe(
            v.string(),
            v.metadata({
              examples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersUnpublishGalaxyClusterId: t.procedure
    .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster unpublished'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster unpublished'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/publish/1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersDeleteGalaxyClusterId: t.procedure
    .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Galaxy cluster successfully soft deleted.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Galaxy cluster successfully soft deleted.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/delete/1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersRestoreGalaxyClusterId: t.procedure
    .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster restored'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster restored'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/restore/1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
