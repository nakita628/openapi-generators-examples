import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisApiextensionsK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/apiextensions.k8s.io/v1/',
    tags: ['apiextensions_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiextensionsK8sIoV1Customresourcedefinitions = os
  .route({
    method: 'GET',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions',
    tags: ['apiextensions_v1'],
    description: 'list or watch objects of kind CustomResourceDefinition',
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
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisApiextensionsK8sIoV1Customresourcedefinitions = os
  .route({
    method: 'POST',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions',
    tags: ['apiextensions_v1'],
    description: 'create a CustomResourceDefinition',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisApiextensionsK8sIoV1Customresourcedefinitions = os
  .route({
    method: 'DELETE',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions',
    tags: ['apiextensions_v1'],
    description: 'delete collection of CustomResourceDefinition',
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

export const getApisApiextensionsK8sIoV1CustomresourcedefinitionsName = os
  .route({
    method: 'GET',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}',
    tags: ['apiextensions_v1'],
    description: 'read the specified CustomResourceDefinition',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisApiextensionsK8sIoV1CustomresourcedefinitionsName = os
  .route({
    method: 'PUT',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}',
    tags: ['apiextensions_v1'],
    description: 'replace the specified CustomResourceDefinition',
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
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisApiextensionsK8sIoV1CustomresourcedefinitionsName = os
  .route({
    method: 'DELETE',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}',
    tags: ['apiextensions_v1'],
    description: 'delete a CustomResourceDefinition',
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

export const patchApisApiextensionsK8sIoV1CustomresourcedefinitionsName = os
  .route({
    method: 'PATCH',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}',
    tags: ['apiextensions_v1'],
    description: 'partially update the specified CustomResourceDefinition',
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
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}/status',
    tags: ['apiextensions_v1'],
    description: 'read status of the specified CustomResourceDefinition',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}/status',
    tags: ['apiextensions_v1'],
    description: 'replace status of the specified CustomResourceDefinition',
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
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}/status',
    tags: ['apiextensions_v1'],
    description: 'partially update status of the specified CustomResourceDefinition',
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
  .output(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiextensionsK8sIoV1WatchCustomresourcedefinitions = os
  .route({
    method: 'GET',
    path: '/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions',
    tags: ['apiextensions_v1'],
    description:
      "watch individual changes to a list of CustomResourceDefinition. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsName = os
  .route({
    method: 'GET',
    path: '/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions/{name}',
    tags: ['apiextensions_v1'],
    description:
      "watch changes to an object of kind CustomResourceDefinition. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
