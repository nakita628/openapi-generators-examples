import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ galaxyId: z.xor([GalaxyIdSchema, UUIDSchema]), body: GalaxyClusterSchema }))
    .output(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGalaxyClustersEditGalaxyClusterId: t.procedure
    .input(
      z.object({
        galaxyClusterId: z.xor([GalaxyClusterIdSchema, UUIDSchema]),
        body: GalaxyClusterSchema,
      }),
    )
    .output(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGalaxyClustersIndexGalaxyId: t.procedure
    .input(z.object({ galaxyId: z.xor([GalaxyIdSchema, UUIDSchema]) }))
    .output(z.array(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersIndexGalaxyId: t.procedure
    .input(
      z.object({
        galaxyId: z.xor([GalaxyIdSchema, UUIDSchema]),
        context: z.enum(['all', 'default', 'org', 'deleted']).exactOptional(),
        searchall: z
          .string()
          .meta({
            description:
              'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
            examples: ['botnet'],
          })
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGalaxyClustersViewGalaxyClusterId: t.procedure
    .input(z.object({ galaxyClusterId: z.xor([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(z.object({ GalaxyCluster: ExtendedGalaxyClusterSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersPublishGalaxyClusterId: t.procedure
    .input(z.object({ galaxyClusterId: z.xor([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        message: z
          .string()
          .meta({ examples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersUnpublishGalaxyClusterId: t.procedure
    .input(z.object({ galaxyClusterId: z.xor([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['GalaxyCluster unpublished'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['GalaxyCluster unpublished'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxy_clusters/publish/1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersDeleteGalaxyClusterId: t.procedure
    .input(z.object({ galaxyClusterId: z.xor([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Galaxy cluster successfully soft deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Galaxy cluster successfully soft deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxy_clusters/delete/1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxyClustersRestoreGalaxyClusterId: t.procedure
    .input(z.object({ galaxyClusterId: z.xor([GalaxyClusterIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['GalaxyCluster restored'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['GalaxyCluster restored'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxy_clusters/restore/1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
