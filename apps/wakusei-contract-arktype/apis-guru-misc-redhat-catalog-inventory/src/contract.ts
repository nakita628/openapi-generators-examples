import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .output(type({})),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
    .input(type({ id: type('string').and(/^\d+$/) }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
    .input(type({ id: type('string').and(/^\d+$/) }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
    .input(type({ id: type('string').and(/^\d+$/) }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
    .input(type({ id: type('string').and(/^\d+$/) }))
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
    .input(type({ id: type('string').and(/^\d+$/) }))
    .output(type(TagSchema).array()),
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
      type({
        id: type('string').and(/^\d+$/),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
    .input(type({ id: type('string').and(/^\d+$/) })),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
    .input(type({ id: type('string').and(/^\d+$/) }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
    .input(type({ id: type('string').and(/^\d+$/) }))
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
      type({
        id: type('string').and(/^\d+$/),
        'service_parameters?': type({}).describe(
          'The provider specific parameters needed to compute list of used service inventories',
        ),
      }),
    )
    .output(type(TagSchema).array()),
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
      type({
        id: type('string').and(/^\d+$/),
        'provider_control_parameters?': type({}).describe(
          'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
        ),
        'service_parameters?': type({}).describe('JSON object with provisioning parameters'),
        'service_plan_id?': IDSchema,
      }),
    )
    .output(type({ 'task_id?': 'string' })),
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
      type({
        id: type('string').and(/^\d+$/),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
      type({
        id: type('string').and(/^\d+$/),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
      type({
        id: type('string').and(/^\d+$/),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
    .input(type({ id: type('string').and(/^\d+$/) }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
    .input(type({ id: type('string').and(/^\d+$/) }))
    .output(SourceSchema),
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
    .input(type({ id: type('string').and(/^\d+$/) })),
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
    .input(type({ id: type('string').and(/^\d+$/) })),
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
      type({
        id: type('string').and(/^\d+$/),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
      type({
        id: type('string').and(/^\d+$/),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
      type({
        id: type('string').and(/^\d+$/),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
      type({
        id: type('string').and(/^\d+$/),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
      type({
        id: type('string').and(/^\d+$/),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
      type({
        id: type('string').and(/^\d+$/),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
        'sort_by?': type('unknown').pipe((data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        }, type({})),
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
      type({
        id: type('string').and(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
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
      type({
        id: type('string').and(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
        'archived_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'child_task_id?': type('string.uuid'),
        'completed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'controller_message_id?': type('string.uuid'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'input?': type({}),
        'message?': type('string'),
        'name?': type('string'),
        'output?': type({}),
        'owner?': type('string'),
        'source_id?': IDSchema,
        'state?': type("'pending' | 'queued' | 'running' | 'timedout' | 'completed'"),
        'status?': type("'ok' | 'warn' | 'unchanged' | 'error'"),
        'target_source_ref?': type('string'),
        'target_type?': type('string'),
        'type?': type('string'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
}
