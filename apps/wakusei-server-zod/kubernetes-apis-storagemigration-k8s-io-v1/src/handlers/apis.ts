import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema,
  IoK8sApiStoragemigrationV1StorageVersionMigrationSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisStoragemigrationK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/storagemigration.k8s.io/v1/',
    tags: ['storagemigration_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisStoragemigrationK8sIoV1Storageversionmigrations = os
  .route({
    method: 'GET',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    tags: ['storagemigration_v1'],
    description: 'list or watch objects of kind StorageVersionMigration',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisStoragemigrationK8sIoV1Storageversionmigrations = os
  .route({
    method: 'POST',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    tags: ['storagemigration_v1'],
    description: 'create a StorageVersionMigration',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisStoragemigrationK8sIoV1Storageversionmigrations = os
  .route({
    method: 'DELETE',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    tags: ['storagemigration_v1'],
    description: 'delete collection of StorageVersionMigration',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      continue: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      gracePeriodSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      orphanDependents: z.stringbool().exactOptional(),
      propagationPolicy: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisStoragemigrationK8sIoV1StorageversionmigrationsName = os
  .route({
    method: 'GET',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    tags: ['storagemigration_v1'],
    description: 'read the specified StorageVersionMigration',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisStoragemigrationK8sIoV1StorageversionmigrationsName = os
  .route({
    method: 'PUT',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    tags: ['storagemigration_v1'],
    description: 'replace the specified StorageVersionMigration',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisStoragemigrationK8sIoV1StorageversionmigrationsName = os
  .route({
    method: 'DELETE',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    tags: ['storagemigration_v1'],
    description: 'delete a StorageVersionMigration',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      gracePeriodSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
      orphanDependents: z.stringbool().exactOptional(),
      propagationPolicy: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisStoragemigrationK8sIoV1StorageversionmigrationsName = os
  .route({
    method: 'PATCH',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    tags: ['storagemigration_v1'],
    description: 'partially update the specified StorageVersionMigration',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    tags: ['storagemigration_v1'],
    description: 'read status of the specified StorageVersionMigration',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    tags: ['storagemigration_v1'],
    description: 'replace status of the specified StorageVersionMigration',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    tags: ['storagemigration_v1'],
    description: 'partially update status of the specified StorageVersionMigration',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisStoragemigrationK8sIoV1WatchStorageversionmigrations = os
  .route({
    method: 'GET',
    path: '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations',
    tags: ['storagemigration_v1'],
    description:
      "watch individual changes to a list of StorageVersionMigration. deprecated: use the 'watch' parameter with a list operation instead.",
  })
  .input(
    z.object({
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsName = os
  .route({
    method: 'GET',
    path: '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations/{name}',
    tags: ['storagemigration_v1'],
    description:
      "watch changes to an object of kind StorageVersionMigration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
  })
  .input(
    z.object({
      name: z.string(),
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
