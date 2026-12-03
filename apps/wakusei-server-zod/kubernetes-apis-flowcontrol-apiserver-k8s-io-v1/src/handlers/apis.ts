import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IoK8sApiFlowcontrolV1FlowSchemaListSchema,
  IoK8sApiFlowcontrolV1FlowSchemaSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisFlowcontrolApiserverK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/',
    tags: ['flowcontrolApiserver_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisFlowcontrolApiserverK8sIoV1Flowschemas = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    tags: ['flowcontrolApiserver_v1'],
    description: 'list or watch objects of kind FlowSchema',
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
  .output(IoK8sApiFlowcontrolV1FlowSchemaListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisFlowcontrolApiserverK8sIoV1Flowschemas = os
  .route({
    method: 'POST',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    tags: ['flowcontrolApiserver_v1'],
    description: 'create a FlowSchema',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisFlowcontrolApiserverK8sIoV1Flowschemas = os
  .route({
    method: 'DELETE',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    tags: ['flowcontrolApiserver_v1'],
    description: 'delete collection of FlowSchema',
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

export const getApisFlowcontrolApiserverK8sIoV1FlowschemasName = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'read the specified FlowSchema',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisFlowcontrolApiserverK8sIoV1FlowschemasName = os
  .route({
    method: 'PUT',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'replace the specified FlowSchema',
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
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisFlowcontrolApiserverK8sIoV1FlowschemasName = os
  .route({
    method: 'DELETE',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'delete a FlowSchema',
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

export const patchApisFlowcontrolApiserverK8sIoV1FlowschemasName = os
  .route({
    method: 'PATCH',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'partially update the specified FlowSchema',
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
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}/status',
    tags: ['flowcontrolApiserver_v1'],
    description: 'read status of the specified FlowSchema',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}/status',
    tags: ['flowcontrolApiserver_v1'],
    description: 'replace status of the specified FlowSchema',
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
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}/status',
    tags: ['flowcontrolApiserver_v1'],
    description: 'partially update status of the specified FlowSchema',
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
  .output(IoK8sApiFlowcontrolV1FlowSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    tags: ['flowcontrolApiserver_v1'],
    description: 'list or watch objects of kind PriorityLevelConfiguration',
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
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations = os
  .route({
    method: 'POST',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    tags: ['flowcontrolApiserver_v1'],
    description: 'create a PriorityLevelConfiguration',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations = os
  .route({
    method: 'DELETE',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    tags: ['flowcontrolApiserver_v1'],
    description: 'delete collection of PriorityLevelConfiguration',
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

export const getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'read the specified PriorityLevelConfiguration',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName = os
  .route({
    method: 'PUT',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'replace the specified PriorityLevelConfiguration',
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
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName = os
  .route({
    method: 'DELETE',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'delete a PriorityLevelConfiguration',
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

export const patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName = os
  .route({
    method: 'PATCH',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description: 'partially update the specified PriorityLevelConfiguration',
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
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}/status',
    tags: ['flowcontrolApiserver_v1'],
    description: 'read status of the specified PriorityLevelConfiguration',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}/status',
    tags: ['flowcontrolApiserver_v1'],
    description: 'replace status of the specified PriorityLevelConfiguration',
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
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}/status',
    tags: ['flowcontrolApiserver_v1'],
    description: 'partially update status of the specified PriorityLevelConfiguration',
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
  .output(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisFlowcontrolApiserverK8sIoV1WatchFlowschemas = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas',
    tags: ['flowcontrolApiserver_v1'],
    description:
      "watch individual changes to a list of FlowSchema. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasName = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description:
      "watch changes to an object of kind FlowSchema. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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

export const getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurations = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations',
    tags: ['flowcontrolApiserver_v1'],
    description:
      "watch individual changes to a list of PriorityLevelConfiguration. deprecated: use the 'watch' parameter with a list operation instead.",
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

export const getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsName = os
  .route({
    method: 'GET',
    path: '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations/{name}',
    tags: ['flowcontrolApiserver_v1'],
    description:
      "watch changes to an object of kind PriorityLevelConfiguration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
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
