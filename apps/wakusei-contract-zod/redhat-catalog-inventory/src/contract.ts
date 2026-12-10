import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  GraphQLRequestSchema,
  GraphQLResponseSchema,
  IDSchema,
  ServiceCredentialSchema,
  ServiceCredentialTypeSchema,
  ServiceCredentialTypesCollectionSchema,
  ServiceCredentialsCollectionSchema,
  ServiceInstanceSchema,
  ServiceInstancesCollectionSchema,
  ServiceInventoriesCollectionSchema,
  ServiceInventorySchema,
  ServiceOfferingNodeSchema,
  ServiceOfferingNodesCollectionSchema,
  ServiceOfferingSchema,
  ServiceOfferingsCollectionSchema,
  ServicePlanSchema,
  ServicePlansCollectionSchema,
  SourceSchema,
  SourcesCollectionSchema,
  TagSchema,
  TagsCollectionSchema,
  TaskSchema,
  TasksCollectionSchema,
} from './components'

export const contract = {
  postGraphql: oc
    .route({
      method: 'POST',
      path: '/graphql',
      summary: 'Perform a GraphQL Query',
      description: 'Performs a GraphQL Query',
      successDescription: 'GraphQL Query Response',
    })
    .input(GraphQLRequestSchema)
    .output(GraphQLResponseSchema),
  getOpenapiJson: oc
    .route({
      method: 'GET',
      path: '/openapi.json',
      summary: 'Return this API document in JSON format',
      successDescription: 'The API document for this version of the API',
    })
    .output(z.object({})),
  getServiceCredentialTypes: oc
    .route({
      method: 'GET',
      path: '/service_credential_types',
      tags: ['ServiceCredentialType'],
      summary: 'List ServiceCredentialTypes',
      description: 'Returns an array of ServiceCredentialType objects',
      successDescription: 'ServiceCredentialTypes collection',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServiceCredentialTypesCollectionSchema),
  getServiceCredentialTypesId: oc
    .route({
      method: 'GET',
      path: '/service_credential_types/{id}',
      tags: ['ServiceCredentialType'],
      summary: 'Show an existing ServiceCredentialType',
      description: 'Returns a ServiceCredentialType object',
      successDescription: 'ServiceCredentialType info',
    })
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(ServiceCredentialTypeSchema),
  getServiceCredentials: oc
    .route({
      method: 'GET',
      path: '/service_credentials',
      tags: ['ServiceCredential'],
      summary: 'List ServiceCredentials',
      description: 'Returns an array of ServiceCredential objects',
      successDescription: 'ServiceCredentials collection',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServiceCredentialsCollectionSchema),
  getServiceCredentialsId: oc
    .route({
      method: 'GET',
      path: '/service_credentials/{id}',
      tags: ['ServiceCredential'],
      summary: 'Show an existing ServiceCredential',
      description: 'Returns a ServiceCredential object',
      successDescription: 'ServiceCredential info',
    })
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(ServiceCredentialSchema),
  getServiceInstances: oc
    .route({
      method: 'GET',
      path: '/service_instances',
      tags: ['ServiceInstance'],
      summary: 'List ServiceInstances',
      description: 'Returns an array of ServiceInstance objects',
      successDescription: 'ServiceInstances collection',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServiceInstancesCollectionSchema),
  getServiceInstancesId: oc
    .route({
      method: 'GET',
      path: '/service_instances/{id}',
      tags: ['ServiceInstance'],
      summary: 'Show an existing ServiceInstance',
      description: 'Returns a ServiceInstance object',
      successDescription: 'ServiceInstance info',
    })
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(ServiceInstanceSchema),
  getServiceInventories: oc
    .route({
      method: 'GET',
      path: '/service_inventories',
      tags: ['ServiceInventory'],
      summary: 'List ServiceInventories',
      description: 'Returns an array of ServiceInventory objects',
      successDescription: 'ServiceInventories collection',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServiceInventoriesCollectionSchema),
  getServiceInventoriesId: oc
    .route({
      method: 'GET',
      path: '/service_inventories/{id}',
      tags: ['ServiceInventory'],
      summary: 'Show an existing ServiceInventory',
      description: 'Returns a ServiceInventory object',
      successDescription: 'ServiceInventory info',
    })
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(ServiceInventorySchema),
  postServiceInventoriesIdTag: oc
    .route({
      method: 'POST',
      path: '/service_inventories/{id}/tag',
      tags: ['ServiceInventory'],
      summary: 'Tag a ServiceInventory',
      description: 'Tags a ServiceInventory object',
      successStatus: 201,
      successDescription: 'ServiceInventory tagged successful',
    })
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(z.array(TagSchema)),
  getServiceInventoriesIdTags: oc
    .route({
      method: 'GET',
      path: '/service_inventories/{id}/tags',
      tags: ['ServiceInventory'],
      summary: 'List Tags for ServiceInventory',
      description: 'Returns an array of Tag objects',
      successDescription: 'Tags collection',
    })
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(TagsCollectionSchema),
  postServiceInventoriesIdUntag: oc
    .route({
      method: 'POST',
      path: '/service_inventories/{id}/untag',
      tags: ['ServiceInventory'],
      summary: 'Untag a ServiceInventory',
      description: 'Untags a ServiceInventory object',
      successStatus: 204,
      successDescription: 'ServiceInventory untagged successfully',
    })
    .input(z.object({ id: z.string().regex(/^\d+$/) })),
  getServiceOfferingNodes: oc
    .route({
      method: 'GET',
      path: '/service_offering_nodes',
      tags: ['ServiceOfferingNode'],
      summary: 'List ServiceOfferingNodes',
      description: 'Returns an array of ServiceOfferingNode objects',
      successDescription: 'ServiceOfferingNodes collection',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServiceOfferingNodesCollectionSchema),
  getServiceOfferingNodesId: oc
    .route({
      method: 'GET',
      path: '/service_offering_nodes/{id}',
      tags: ['ServiceOfferingNode'],
      summary: 'Show an existing ServiceOfferingNode',
      description: 'Returns a ServiceOfferingNode object',
      successDescription: 'ServiceOfferingNode info',
    })
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(ServiceOfferingNodeSchema),
  getServiceOfferings: oc
    .route({
      method: 'GET',
      path: '/service_offerings',
      tags: ['ServiceOffering'],
      summary: 'List ServiceOfferings',
      description: 'Returns an array of ServiceOffering objects',
      successDescription: 'ServiceOfferings collection',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServiceOfferingsCollectionSchema),
  getServiceOfferingsId: oc
    .route({
      method: 'GET',
      path: '/service_offerings/{id}',
      tags: ['ServiceOffering'],
      summary: 'Show an existing ServiceOffering',
      description: 'Returns a ServiceOffering object',
      successDescription: 'ServiceOffering info',
    })
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(ServiceOfferingSchema),
  postServiceOfferingsIdAppliedInventoriesTags: oc
    .route({
      method: 'POST',
      path: '/service_offerings/{id}/applied_inventories_tags',
      tags: ['ServiceOffering'],
      summary: 'Invokes computing of ServiceInventories tags for given ServiceOffering',
      description: 'Returns an array of inventories tags',
      successDescription: 'Returns an array of inventories tags for the computing result',
    })
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        service_parameters: z
          .object({})
          .meta({
            description:
              'The provider specific parameters needed to compute list of used service inventories',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(TagSchema)),
  postServiceOfferingsIdOrder: oc
    .route({
      method: 'POST',
      path: '/service_offerings/{id}/order',
      tags: ['ServiceOffering'],
      summary: 'Order an existing ServiceOffering',
      description: 'Returns a Task id',
      successDescription: 'Returns a task ID for the order',
    })
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        service_parameters: z
          .object({})
          .meta({ description: 'JSON object with provisioning parameters' })
          .exactOptional(),
        provider_control_parameters: z
          .object({})
          .meta({
            description:
              'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
          })
          .exactOptional(),
        service_plan_id: IDSchema.exactOptional(),
      }),
    )
    .output(z.object({ task_id: z.string().exactOptional() })),
  getServiceOfferingsIdServiceInstances: oc
    .route({
      method: 'GET',
      path: '/service_offerings/{id}/service_instances',
      tags: ['ServiceOffering'],
      summary: 'List ServiceInstances for ServiceOffering',
      description: 'Returns an array of ServiceInstance objects',
      successDescription: 'ServiceInstances collection',
    })
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServiceInstancesCollectionSchema),
  getServiceOfferingsIdServiceOfferingNodes: oc
    .route({
      method: 'GET',
      path: '/service_offerings/{id}/service_offering_nodes',
      tags: ['ServiceOffering'],
      summary: 'List ServiceOfferingNodes for ServiceOffering',
      description: 'Returns an array of ServiceOfferingNode objects',
      successDescription: 'ServiceOfferingNodes collection',
    })
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServiceOfferingNodesCollectionSchema),
  getServiceOfferingsIdServicePlans: oc
    .route({
      method: 'GET',
      path: '/service_offerings/{id}/service_plans',
      tags: ['ServiceOffering'],
      summary: 'List ServicePlans for ServiceOffering',
      description: 'Returns an array of ServicePlan objects',
      successDescription: 'ServicePlans collection',
    })
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServicePlansCollectionSchema),
  getServicePlans: oc
    .route({
      method: 'GET',
      path: '/service_plans',
      tags: ['ServicePlan'],
      summary: 'List ServicePlans',
      description: 'Returns an array of ServicePlan objects',
      successDescription: 'ServicePlans collection',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServicePlansCollectionSchema),
  getServicePlansId: oc
    .route({
      method: 'GET',
      path: '/service_plans/{id}',
      tags: ['ServicePlan'],
      summary: 'Show an existing ServicePlan',
      description: 'Returns a ServicePlan object',
      successDescription: 'ServicePlan info',
    })
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(ServicePlanSchema),
  getSources: oc
    .route({
      method: 'GET',
      path: '/sources',
      tags: ['Source'],
      summary: 'List Sources',
      description: 'Returns an array of Source objects',
      successDescription: 'Sources collection',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(SourcesCollectionSchema),
  getSourcesId: oc
    .route({
      method: 'GET',
      path: '/sources/{id}',
      tags: ['Source'],
      summary: 'Show an existing Source',
      description: 'Returns a Source object',
      successDescription: 'Source info',
    })
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(SourceSchema),
  patchSourcesIdRefresh: oc
    .route({
      method: 'PATCH',
      path: '/sources/{id}/refresh',
      tags: ['Source'],
      summary: ' Refresh an existing Source',
      description: 'Refresh a source object',
      successStatus: 204,
      successDescription: 'Updated, no content',
    })
    .input(z.object({ id: z.string().regex(/^\d+$/) })),
  patchSourcesIdIncrementalRefresh: oc
    .route({
      method: 'PATCH',
      path: '/sources/{id}/incremental_refresh',
      tags: ['Source'],
      summary: 'Incremental Refresh an existing Source',
      description: 'Incremental Refresh a source object',
      successStatus: 204,
      successDescription: 'Updated, no content',
    })
    .input(z.object({ id: z.string().regex(/^\d+$/) })),
  getSourcesIdServiceInstances: oc
    .route({
      method: 'GET',
      path: '/sources/{id}/service_instances',
      tags: ['Source'],
      summary: 'List ServiceInstances for Source',
      description: 'Returns an array of ServiceInstance objects',
      successDescription: 'ServiceInstances collection',
    })
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServiceInstancesCollectionSchema),
  getSourcesIdServiceInventories: oc
    .route({
      method: 'GET',
      path: '/sources/{id}/service_inventories',
      tags: ['Source'],
      summary: 'List ServiceInventories for Source',
      description: 'Returns an array of ServiceInventory objects',
      successDescription: 'ServiceInventories collection',
    })
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServiceInventoriesCollectionSchema),
  getSourcesIdServiceOfferingNodes: oc
    .route({
      method: 'GET',
      path: '/sources/{id}/service_offering_nodes',
      tags: ['Source'],
      summary: 'List ServiceOfferingNodes for Source',
      description: 'Returns an array of ServiceOfferingNode objects',
      successDescription: 'ServiceOfferingNodes collection',
    })
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServiceOfferingNodesCollectionSchema),
  getSourcesIdServiceOfferings: oc
    .route({
      method: 'GET',
      path: '/sources/{id}/service_offerings',
      tags: ['Source'],
      summary: 'List ServiceOfferings for Source',
      description: 'Returns an array of ServiceOffering objects',
      successDescription: 'ServiceOfferings collection',
    })
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServiceOfferingsCollectionSchema),
  getSourcesIdServicePlans: oc
    .route({
      method: 'GET',
      path: '/sources/{id}/service_plans',
      tags: ['Source'],
      summary: 'List ServicePlans for Source',
      description: 'Returns an array of ServicePlan objects',
      successDescription: 'ServicePlans collection',
    })
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(ServicePlansCollectionSchema),
  getSourcesIdTasks: oc
    .route({
      method: 'GET',
      path: '/sources/{id}/tasks',
      tags: ['Source'],
      summary: 'List Tasks for Source',
      description: 'Returns an array of Task objects',
      successDescription: 'Tasks collection',
    })
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(TasksCollectionSchema),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['Tags'],
      summary: 'List Tags',
      description: 'Returns an array of Tag objects',
      successDescription: 'Tags collection',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(TagsCollectionSchema),
  getTasks: oc
    .route({
      method: 'GET',
      path: '/tasks',
      tags: ['Task'],
      summary: 'List Tasks',
      description: 'Returns an array of Task objects',
      successDescription: 'Tasks collection',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
        sort_by: z
          .preprocess((val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          }, z.object({}))
          .exactOptional(),
      }),
    )
    .output(TasksCollectionSchema),
  getTasksId: oc
    .route({
      method: 'GET',
      path: '/tasks/{id}',
      tags: ['Task'],
      summary: 'Show an existing Task',
      description: 'Returns a Task object',
      successDescription: 'Task info',
    })
    .input(
      z.object({
        id: z.string().regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
      }),
    )
    .output(TaskSchema),
  patchTasksId: oc
    .route({
      method: 'PATCH',
      path: '/tasks/{id}',
      tags: ['Task'],
      summary: 'Update an existing Task',
      description: 'Updates a Task object',
      successStatus: 204,
      successDescription: 'Updated, no content',
    })
    .input(
      z.object({
        id: z.string().regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
        archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        completed_at: z.iso.datetime({ offset: true }).exactOptional(),
        input: z
          .object({})
          .meta({ examples: ['Task payload input content'], readOnly: true })
          .exactOptional(),
        output: z
          .object({})
          .meta({ examples: ['Result of Task Execution'] })
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Order Service Plan'] })
          .exactOptional(),
        source_id: IDSchema.exactOptional(),
        state: z
          .enum(['pending', 'queued', 'running', 'timedout', 'completed'])
          .meta({ examples: ['running'] })
          .exactOptional(),
        status: z
          .enum(['ok', 'warn', 'unchanged', 'error'])
          .meta({ examples: ['error'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['CloudConnectorTask'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['received message starting inventory collection'] })
          .exactOptional(),
        controller_message_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        child_task_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        target_source_ref: z.string().exactOptional(),
        target_type: z.string().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        owner: z
          .string()
          .meta({ examples: ['jdoe'], readOnly: true })
          .exactOptional(),
      }),
    ),
}
