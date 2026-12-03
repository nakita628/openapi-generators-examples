import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
  IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema,
  IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema,
} from '../components'

export const getApisApiregistrationK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/',
    tags: ['apiregistration_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiregistrationK8sIoV1Apiservices = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/apiservices',
    tags: ['apiregistration_v1'],
    description: 'list or watch objects of kind APIService',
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
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisApiregistrationK8sIoV1Apiservices = os
  .route({
    method: 'POST',
    path: '/apis/apiregistration.k8s.io/v1/apiservices',
    tags: ['apiregistration_v1'],
    description: 'create an APIService',
  })
  .input(
    v.object({
      pretty: v.optional(v.string()),
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
    }),
  )
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisApiregistrationK8sIoV1Apiservices = os
  .route({
    method: 'DELETE',
    path: '/apis/apiregistration.k8s.io/v1/apiservices',
    tags: ['apiregistration_v1'],
    description: 'delete collection of APIService',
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

export const getApisApiregistrationK8sIoV1ApiservicesName = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}',
    tags: ['apiregistration_v1'],
    description: 'read the specified APIService',
  })
  .input(v.object({ name: v.string(), pretty: v.optional(v.string()) }))
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisApiregistrationK8sIoV1ApiservicesName = os
  .route({
    method: 'PUT',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}',
    tags: ['apiregistration_v1'],
    description: 'replace the specified APIService',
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
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisApiregistrationK8sIoV1ApiservicesName = os
  .route({
    method: 'DELETE',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}',
    tags: ['apiregistration_v1'],
    description: 'delete an APIService',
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

export const patchApisApiregistrationK8sIoV1ApiservicesName = os
  .route({
    method: 'PATCH',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}',
    tags: ['apiregistration_v1'],
    description: 'partially update the specified APIService',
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
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiregistrationK8sIoV1ApiservicesNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status',
    tags: ['apiregistration_v1'],
    description: 'read status of the specified APIService',
  })
  .input(v.object({ name: v.string(), pretty: v.optional(v.string()) }))
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisApiregistrationK8sIoV1ApiservicesNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status',
    tags: ['apiregistration_v1'],
    description: 'replace status of the specified APIService',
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
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisApiregistrationK8sIoV1ApiservicesNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status',
    tags: ['apiregistration_v1'],
    description: 'partially update status of the specified APIService',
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
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiregistrationK8sIoV1WatchApiservices = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/watch/apiservices',
    tags: ['apiregistration_v1'],
    description:
      "watch individual changes to a list of APIService. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisApiregistrationK8sIoV1WatchApiservicesName = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/watch/apiservices/{name}',
    tags: ['apiregistration_v1'],
    description:
      "watch changes to an object of kind APIService. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
