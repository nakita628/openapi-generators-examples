import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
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

export const getApisApiregistrationK8sIoV1ApiservicesName = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}',
    tags: ['apiregistration_v1'],
    description: 'read the specified APIService',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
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
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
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

export const patchApisApiregistrationK8sIoV1ApiservicesName = os
  .route({
    method: 'PATCH',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}',
    tags: ['apiregistration_v1'],
    description: 'partially update the specified APIService',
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
  .output(IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiregistrationK8sIoV1ApiservicesNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status',
    tags: ['apiregistration_v1'],
    description: 'read status of the specified APIService',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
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
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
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

export const getApisApiregistrationK8sIoV1WatchApiservicesName = os
  .route({
    method: 'GET',
    path: '/apis/apiregistration.k8s.io/v1/watch/apiservices/{name}',
    tags: ['apiregistration_v1'],
    description:
      "watch changes to an object of kind APIService. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
