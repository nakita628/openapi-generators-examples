import { os } from '@orpc/server'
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

export const getGalaxies = os
  .route({
    method: 'GET',
    path: '/galaxies',
    tags: ['Galaxies'],
    summary: 'Get galaxies',
    successDescription: 'A list of galaxies',
  })
  .output(z.array(z.object({ Galaxy: GalaxySchema.exactOptional() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxies = os
  .route({
    method: 'POST',
    path: '/galaxies',
    tags: ['Galaxies'],
    summary: 'Search galaxies',
    successDescription: 'A list of galaxies',
  })
  .input(z.object({ value: GalaxyValueSearchFilterSchema.exactOptional() }))
  .output(z.array(z.object({ Galaxy: GalaxySchema.exactOptional() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGalaxiesViewGalaxyId = os
  .route({
    method: 'GET',
    path: '/galaxies/view/{galaxyId}',
    tags: ['Galaxies'],
    summary: 'Get galaxy by ID',
    successDescription: 'A extended galaxy response',
  })
  .input(z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }))
  .output(ExtendedGalaxySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxiesUpdate = os
  .route({
    method: 'POST',
    path: '/galaxies/update',
    tags: ['Galaxies'],
    summary: 'Force update the galaxies with the galaxy json definitions',
    successDescription: 'Update galaxies response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGalaxiesDeleteGalaxyId = os
  .route({
    method: 'DELETE',
    path: '/galaxies/delete/{galaxyId}',
    tags: ['Galaxies'],
    summary: 'Delete a galaxy',
    successDescription: 'Delete galaxy response',
  })
  .input(z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxiesImport = os
  .route({
    method: 'POST',
    path: '/galaxies/import',
    tags: ['Galaxies'],
    summary: 'Import a galaxy cluster',
    successDescription: 'Import galaxy cluster response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxiesExportGalaxyId = os
  .route({
    method: 'POST',
    path: '/galaxies/export/{galaxyId}',
    tags: ['Galaxies'],
    summary: 'Export galaxy clusters',
    successDescription: 'Export galaxy clusters response',
  })
  .input(
    z.object({
      galaxyId: z.union([GalaxyIdSchema, UUIDSchema]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocal = os
  .route({
    method: 'POST',
    path: '/galaxies/attachCluster/{attachTargetId}/{attachTargetType}/local:{local}',
    tags: ['Galaxies'],
    summary: 'Attach the galaxy cluster tag a given entity',
    successDescription: 'Attach galaxy cluster response',
  })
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
        .meta({ description: 'Status message of the operation.', examples: ['Cluster attached.'] })
        .exactOptional(),
      check_publish: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
