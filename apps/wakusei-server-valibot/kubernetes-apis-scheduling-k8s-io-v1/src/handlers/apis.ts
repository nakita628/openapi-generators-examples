import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IoK8sApiSchedulingV1PriorityClassListSchema,
  IoK8sApiSchedulingV1PriorityClassSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisSchedulingK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/scheduling.k8s.io/v1/',
    tags: ['scheduling_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisSchedulingK8sIoV1Priorityclasses = os
  .route({
    method: 'GET',
    path: '/apis/scheduling.k8s.io/v1/priorityclasses',
    tags: ['scheduling_v1'],
    description: 'list or watch objects of kind PriorityClass',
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
  .output(IoK8sApiSchedulingV1PriorityClassListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisSchedulingK8sIoV1Priorityclasses = os
  .route({
    method: 'POST',
    path: '/apis/scheduling.k8s.io/v1/priorityclasses',
    tags: ['scheduling_v1'],
    description: 'create a PriorityClass',
  })
  .input(
    v.object({
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
    }),
  )
  .output(IoK8sApiSchedulingV1PriorityClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisSchedulingK8sIoV1Priorityclasses = os
  .route({
    method: 'DELETE',
    path: '/apis/scheduling.k8s.io/v1/priorityclasses',
    tags: ['scheduling_v1'],
    description: 'delete collection of PriorityClass',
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

export const getApisSchedulingK8sIoV1PriorityclassesName = os
  .route({
    method: 'GET',
    path: '/apis/scheduling.k8s.io/v1/priorityclasses/{name}',
    tags: ['scheduling_v1'],
    description: 'read the specified PriorityClass',
  })
  .input(v.object({ name: v.string(), pretty: v.optional(v.string()) }))
  .output(IoK8sApiSchedulingV1PriorityClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisSchedulingK8sIoV1PriorityclassesName = os
  .route({
    method: 'PUT',
    path: '/apis/scheduling.k8s.io/v1/priorityclasses/{name}',
    tags: ['scheduling_v1'],
    description: 'replace the specified PriorityClass',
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
  .output(IoK8sApiSchedulingV1PriorityClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisSchedulingK8sIoV1PriorityclassesName = os
  .route({
    method: 'DELETE',
    path: '/apis/scheduling.k8s.io/v1/priorityclasses/{name}',
    tags: ['scheduling_v1'],
    description: 'delete a PriorityClass',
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

export const patchApisSchedulingK8sIoV1PriorityclassesName = os
  .route({
    method: 'PATCH',
    path: '/apis/scheduling.k8s.io/v1/priorityclasses/{name}',
    tags: ['scheduling_v1'],
    description: 'partially update the specified PriorityClass',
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
  .output(IoK8sApiSchedulingV1PriorityClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisSchedulingK8sIoV1WatchPriorityclasses = os
  .route({
    method: 'GET',
    path: '/apis/scheduling.k8s.io/v1/watch/priorityclasses',
    tags: ['scheduling_v1'],
    description:
      "watch individual changes to a list of PriorityClass. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisSchedulingK8sIoV1WatchPriorityclassesName = os
  .route({
    method: 'GET',
    path: '/apis/scheduling.k8s.io/v1/watch/priorityclasses/{name}',
    tags: ['scheduling_v1'],
    description:
      "watch changes to an object of kind PriorityClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
