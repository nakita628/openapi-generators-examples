import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(v.partial(v.object({ Galaxy: GalaxySchema }))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxies = os
  .route({
    method: 'POST',
    path: '/galaxies',
    tags: ['Galaxies'],
    summary: 'Search galaxies',
    successDescription: 'A list of galaxies',
  })
  .input(v.partial(v.object({ value: GalaxyValueSearchFilterSchema })))
  .output(v.array(v.partial(v.object({ Galaxy: GalaxySchema }))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGalaxiesViewGalaxyId = os
  .route({
    method: 'GET',
    path: '/galaxies/view/{galaxyId}',
    tags: ['Galaxies'],
    summary: 'Get galaxy by ID',
    successDescription: 'A extended galaxy response',
  })
  .input(v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }))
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
    v.partial(
      v.object({
        saved: v.pipe(
          v.nullable(v.boolean()),
          v.description('Present and `true` if the galaxies were successfully updated.'),
        ),
        success: v.pipe(
          v.nullable(v.boolean()),
          v.description('Present and `true` if the galaxies were successfully updated.'),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['Galaxies updated.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Galaxies updated.'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/galaxies/update'] })),
      }),
    ),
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
  .input(v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        saved: v.pipe(
          v.nullable(v.boolean()),
          v.description('Present and `true` if the galaxy was successfully removed.'),
        ),
        success: v.pipe(
          v.nullable(v.boolean()),
          v.description('Present and `true` if the galaxy was successfully removed.'),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['Galaxy deleted'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Galaxy deleted'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/galaxies/delete'] })),
      }),
    ),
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
  .input(v.array(ImportGalaxyClusterItemSchema))
  .output(
    v.partial(
      v.object({
        saved: v.pipe(
          v.nullable(v.boolean()),
          v.description('Present and `true` if the galaxy was successfully imported.'),
        ),
        success: v.pipe(
          v.nullable(v.boolean()),
          v.description('Present and `true` if the galaxy was successfully imported.'),
        ),
        name: v.pipe(
          v.string(),
          v.metadata({ examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."] }),
        ),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ["'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed."] }),
        ),
        url: v.pipe(v.string(), v.metadata({ examples: ['/galaxies/import'] })),
      }),
    ),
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
    v.object({
      galaxyId: v.union([GalaxyIdSchema, UUIDSchema]),
      Galaxy: v.optional(
        v.partial(
          v.object({
            default: v.pipe(
              v.boolean(),
              v.description(
                'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
              ),
            ),
            custom: v.pipe(
              v.boolean(),
              v.description(
                'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
              ),
            ),
            distribution: v.pipe(
              v.union([DistributionLevelIdSchema, v.array(DistributionLevelIdSchema)]),
              v.description(
                'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
              ),
            ),
            format: v.pipe(
              v.picklist(['default', 'misp-galaxy']),
              v.description(
                'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
              ),
            ),
            download: v.pipe(
              v.boolean(),
              v.description(
                'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
              ),
            ),
          }),
        ),
      ),
    }),
  )
  .output(v.union([v.array(GalaxyClusterSchema), GalaxyMispFormatSchema]))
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
    v.object({
      attachTargetId: v.union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
      attachTargetType: v.picklist(['event', 'attribute', 'tag_collection']),
      local: IsLocalSchema,
      Galaxy: v.optional(
        v.partial(
          v.object({
            target_id: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Target galaxy cluster to attach.'),
              v.metadata({ examples: [1235] }),
            ),
          }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        saved: v.pipe(
          v.boolean(),
          v.description('Present and `true` if the galaxy cluster was successfully attached.'),
        ),
        success: v.pipe(
          v.string(),
          v.description('Status message of the operation.'),
          v.metadata({ examples: ['Cluster attached.'] }),
        ),
        check_publish: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
