import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      pretty: v.optional(v.string()),
      allowWatchBookmarks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      continue: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
      labelSelector: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      resourceVersion: v.optional(v.string()),
      resourceVersionMatch: v.optional(v.string()),
      sendInitialEvents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      shardSelector: v.optional(v.string()),
      timeoutSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      watch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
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
    v.object({
      pretty: v.optional(v.string()),
      continue: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
      gracePeriodSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      labelSelector: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      orphanDependents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      propagationPolicy: v.optional(v.string()),
      resourceVersion: v.optional(v.string()),
      resourceVersionMatch: v.optional(v.string()),
      sendInitialEvents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      shardSelector: v.optional(v.string()),
      timeoutSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(v.object({ name: v.string(), pretty: v.optional(v.string()) }))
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
    v.object({
      name: v.string(),
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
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
    v.object({
      name: v.string(),
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      gracePeriodSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      orphanDependents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      propagationPolicy: v.optional(v.string()),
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
    v.object({
      name: v.string(),
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ name: v.string(), pretty: v.optional(v.string()) }))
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
    v.object({
      name: v.string(),
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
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
    v.object({
      name: v.string(),
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      allowWatchBookmarks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      continue: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
      labelSelector: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pretty: v.optional(v.string()),
      resourceVersion: v.optional(v.string()),
      resourceVersionMatch: v.optional(v.string()),
      sendInitialEvents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      shardSelector: v.optional(v.string()),
      timeoutSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      watch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      name: v.string(),
      allowWatchBookmarks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      continue: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
      labelSelector: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pretty: v.optional(v.string()),
      resourceVersion: v.optional(v.string()),
      resourceVersionMatch: v.optional(v.string()),
      sendInitialEvents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      shardSelector: v.optional(v.string()),
      timeoutSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      watch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
