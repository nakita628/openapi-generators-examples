import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(type({ 'Galaxy?': GalaxySchema })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxies = os
  .route({
    method: 'POST',
    path: '/galaxies',
    tags: ['Galaxies'],
    summary: 'Search galaxies',
    successDescription: 'A list of galaxies',
  })
  .input(type({ 'value?': GalaxyValueSearchFilterSchema }))
  .output(type(type({ 'Galaxy?': GalaxySchema })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGalaxiesViewGalaxyId = os
  .route({
    method: 'GET',
    path: '/galaxies/view/{galaxyId}',
    tags: ['Galaxies'],
    summary: 'Get galaxy by ID',
    successDescription: 'A extended galaxy response',
  })
  .input(type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) }))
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
    type({
      'saved?': type('boolean | null').describe(
        'Present and `true` if the galaxies were successfully updated.',
      ),
      'success?': type('boolean | null').describe(
        'Present and `true` if the galaxies were successfully updated.',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
  .input(type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': type('boolean | null').describe(
        'Present and `true` if the galaxy was successfully removed.',
      ),
      'success?': type('boolean | null').describe(
        'Present and `true` if the galaxy was successfully removed.',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
  .input(type(ImportGalaxyClusterItemSchema).array())
  .output(
    type({
      'saved?': type('boolean | null').describe(
        'Present and `true` if the galaxy was successfully imported.',
      ),
      'success?': type('boolean | null').describe(
        'Present and `true` if the galaxy was successfully imported.',
      ),
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
    type({
      galaxyId: type(GalaxyIdSchema).or(UUIDSchema),
      'Galaxy?': type({
        'default?': type('boolean').describe(
          'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
        ),
        'custom?': type('boolean').describe(
          'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
        ),
        'distribution?': type(DistributionLevelIdSchema)
          .or(type(DistributionLevelIdSchema).array())
          .describe(
            'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
          ),
        'format?': type("'default' | 'misp-galaxy'").describe(
          'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
        ),
        'download?': type('boolean').describe(
          'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
        ),
      }),
    }),
  )
  .output(type(type(GalaxyClusterSchema).array()).or(GalaxyMispFormatSchema))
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
    type({
      attachTargetId: type(type(EventIdSchema).or(AttributeIdSchema)).or(TagCollectionIdSchema),
      attachTargetType: type("'event' | 'attribute' | 'tag_collection'"),
      local: IsLocalSchema,
      'Galaxy?': type({
        'target_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Target galaxy cluster to attach.',
        ),
      }),
    }),
  )
  .output(
    type({
      'saved?': type('boolean').describe(
        'Present and `true` if the galaxy cluster was successfully attached.',
      ),
      'success?': type('string').describe('Status message of the operation.'),
      'check_publish?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
