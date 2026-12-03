import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IoK8sApiBatchV1CronJobListSchema,
  IoK8sApiBatchV1CronJobSchema,
  IoK8sApiBatchV1JobListSchema,
  IoK8sApiBatchV1JobSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisBatchV1 = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/',
    tags: ['batch_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisBatchV1Cronjobs = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/cronjobs',
    tags: ['batch_v1'],
    description: 'list or watch objects of kind CronJob',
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
  .output(IoK8sApiBatchV1CronJobListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisBatchV1Jobs = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/jobs',
    tags: ['batch_v1'],
    description: 'list or watch objects of kind Job',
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
  .output(IoK8sApiBatchV1JobListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisBatchV1NamespacesNamespaceCronjobs = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/namespaces/{namespace}/cronjobs',
    tags: ['batch_v1'],
    description: 'list or watch objects of kind CronJob',
  })
  .input(
    z.object({
      namespace: z.string(),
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
  .output(IoK8sApiBatchV1CronJobListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisBatchV1NamespacesNamespaceCronjobs = os
  .route({
    method: 'POST',
    path: '/apis/batch/v1/namespaces/{namespace}/cronjobs',
    tags: ['batch_v1'],
    description: 'create a CronJob',
  })
  .input(
    z.object({
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiBatchV1CronJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisBatchV1NamespacesNamespaceCronjobs = os
  .route({
    method: 'DELETE',
    path: '/apis/batch/v1/namespaces/{namespace}/cronjobs',
    tags: ['batch_v1'],
    description: 'delete collection of CronJob',
  })
  .input(
    z.object({
      namespace: z.string(),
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

export const getApisBatchV1NamespacesNamespaceCronjobsName = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}',
    tags: ['batch_v1'],
    description: 'read the specified CronJob',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiBatchV1CronJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisBatchV1NamespacesNamespaceCronjobsName = os
  .route({
    method: 'PUT',
    path: '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}',
    tags: ['batch_v1'],
    description: 'replace the specified CronJob',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiBatchV1CronJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisBatchV1NamespacesNamespaceCronjobsName = os
  .route({
    method: 'DELETE',
    path: '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}',
    tags: ['batch_v1'],
    description: 'delete a CronJob',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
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

export const patchApisBatchV1NamespacesNamespaceCronjobsName = os
  .route({
    method: 'PATCH',
    path: '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}',
    tags: ['batch_v1'],
    description: 'partially update the specified CronJob',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiBatchV1CronJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisBatchV1NamespacesNamespaceCronjobsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}/status',
    tags: ['batch_v1'],
    description: 'read status of the specified CronJob',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiBatchV1CronJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisBatchV1NamespacesNamespaceCronjobsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}/status',
    tags: ['batch_v1'],
    description: 'replace status of the specified CronJob',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiBatchV1CronJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisBatchV1NamespacesNamespaceCronjobsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}/status',
    tags: ['batch_v1'],
    description: 'partially update status of the specified CronJob',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiBatchV1CronJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisBatchV1NamespacesNamespaceJobs = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/namespaces/{namespace}/jobs',
    tags: ['batch_v1'],
    description: 'list or watch objects of kind Job',
  })
  .input(
    z.object({
      namespace: z.string(),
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
  .output(IoK8sApiBatchV1JobListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisBatchV1NamespacesNamespaceJobs = os
  .route({
    method: 'POST',
    path: '/apis/batch/v1/namespaces/{namespace}/jobs',
    tags: ['batch_v1'],
    description: 'create a Job',
  })
  .input(
    z.object({
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiBatchV1JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisBatchV1NamespacesNamespaceJobs = os
  .route({
    method: 'DELETE',
    path: '/apis/batch/v1/namespaces/{namespace}/jobs',
    tags: ['batch_v1'],
    description: 'delete collection of Job',
  })
  .input(
    z.object({
      namespace: z.string(),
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

export const getApisBatchV1NamespacesNamespaceJobsName = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/namespaces/{namespace}/jobs/{name}',
    tags: ['batch_v1'],
    description: 'read the specified Job',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiBatchV1JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisBatchV1NamespacesNamespaceJobsName = os
  .route({
    method: 'PUT',
    path: '/apis/batch/v1/namespaces/{namespace}/jobs/{name}',
    tags: ['batch_v1'],
    description: 'replace the specified Job',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiBatchV1JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisBatchV1NamespacesNamespaceJobsName = os
  .route({
    method: 'DELETE',
    path: '/apis/batch/v1/namespaces/{namespace}/jobs/{name}',
    tags: ['batch_v1'],
    description: 'delete a Job',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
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

export const patchApisBatchV1NamespacesNamespaceJobsName = os
  .route({
    method: 'PATCH',
    path: '/apis/batch/v1/namespaces/{namespace}/jobs/{name}',
    tags: ['batch_v1'],
    description: 'partially update the specified Job',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiBatchV1JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisBatchV1NamespacesNamespaceJobsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/namespaces/{namespace}/jobs/{name}/status',
    tags: ['batch_v1'],
    description: 'read status of the specified Job',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiBatchV1JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisBatchV1NamespacesNamespaceJobsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/batch/v1/namespaces/{namespace}/jobs/{name}/status',
    tags: ['batch_v1'],
    description: 'replace status of the specified Job',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiBatchV1JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisBatchV1NamespacesNamespaceJobsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/batch/v1/namespaces/{namespace}/jobs/{name}/status',
    tags: ['batch_v1'],
    description: 'partially update status of the specified Job',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiBatchV1JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisBatchV1WatchCronjobs = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/watch/cronjobs',
    tags: ['batch_v1'],
    description:
      "watch individual changes to a list of CronJob. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisBatchV1WatchJobs = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/watch/jobs',
    tags: ['batch_v1'],
    description:
      "watch individual changes to a list of Job. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisBatchV1WatchNamespacesNamespaceCronjobs = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/watch/namespaces/{namespace}/cronjobs',
    tags: ['batch_v1'],
    description:
      "watch individual changes to a list of CronJob. deprecated: use the 'watch' parameter with a list operation instead.",
  })
  .input(
    z.object({
      namespace: z.string(),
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

export const getApisBatchV1WatchNamespacesNamespaceCronjobsName = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/watch/namespaces/{namespace}/cronjobs/{name}',
    tags: ['batch_v1'],
    description:
      "watch changes to an object of kind CronJob. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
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

export const getApisBatchV1WatchNamespacesNamespaceJobs = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/watch/namespaces/{namespace}/jobs',
    tags: ['batch_v1'],
    description:
      "watch individual changes to a list of Job. deprecated: use the 'watch' parameter with a list operation instead.",
  })
  .input(
    z.object({
      namespace: z.string(),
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

export const getApisBatchV1WatchNamespacesNamespaceJobsName = os
  .route({
    method: 'GET',
    path: '/apis/batch/v1/watch/namespaces/{namespace}/jobs/{name}',
    tags: ['batch_v1'],
    description:
      "watch changes to an object of kind Job. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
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
