import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(z.array(z.object({ Galaxy: GalaxySchema.exactOptional() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxies: t.procedure
    .input(z.object({ value: GalaxyValueSearchFilterSchema.exactOptional() }))
    .output(z.array(z.object({ Galaxy: GalaxySchema.exactOptional() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGalaxiesViewGalaxyId: t.procedure
    .input(z.object({ galaxyId: z.xor([GalaxyIdSchema, UUIDSchema]) }))
    .output(ExtendedGalaxySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxiesUpdate: t.procedure
    .output(
      z.object({
        saved: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxies were successfully updated.' })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxies were successfully updated.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Galaxies updated.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Galaxies updated.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxies/update'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGalaxiesDeleteGalaxyId: t.procedure
    .input(z.object({ galaxyId: z.xor([GalaxyIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxy was successfully removed.' })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxy was successfully removed.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Galaxy deleted'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Galaxy deleted'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxies/delete'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxiesImport: t.procedure
    .input(z.array(ImportGalaxyClusterItemSchema))
    .output(
      z.object({
        saved: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxy was successfully imported.' })
          .exactOptional(),
        success: z
          .boolean()
          .nullable()
          .meta({ description: 'Present and `true` if the galaxy was successfully imported.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/galaxies/import'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxiesExportGalaxyId: t.procedure
    .input(
      z.object({
        galaxyId: z.xor([GalaxyIdSchema, UUIDSchema]),
        Galaxy: z
          .object({
            default: z
              .boolean()
              .meta({
                description:
                  'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
              })
              .exactOptional(),
            custom: z
              .boolean()
              .meta({
                description:
                  'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
              })
              .exactOptional(),
            distribution: z
              .xor([DistributionLevelIdSchema, z.array(DistributionLevelIdSchema)])
              .meta({
                description:
                  'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
              })
              .exactOptional(),
            format: z
              .enum(['default', 'misp-galaxy'])
              .meta({
                description:
                  'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
              })
              .exactOptional(),
            download: z
              .boolean()
              .meta({
                description:
                  'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.xor([z.array(GalaxyClusterSchema), GalaxyMispFormatSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocal: t.procedure
    .input(
      z.object({
        attachTargetId: z.union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
        attachTargetType: z.enum(['event', 'attribute', 'tag_collection']),
        local: IsLocalSchema,
        Galaxy: z
          .object({
            target_id: z
              .int32()
              .meta({ description: 'Target galaxy cluster to attach.', examples: [1235] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        saved: z
          .boolean()
          .meta({
            description: 'Present and `true` if the galaxy cluster was successfully attached.',
          })
          .exactOptional(),
        success: z
          .string()
          .meta({
            description: 'Status message of the operation.',
            examples: ['Cluster attached.'],
          })
          .exactOptional(),
        check_publish: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
