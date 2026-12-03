import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AwsFiltersSchema,
  AwsRegionSchema,
  AwsRegionsSchema,
  ConsulSchema,
  ConsulsSchema,
} from '../components'

export const getServiceDiscoveryAws = os
  .route({
    method: 'GET',
    path: '/service_discovery/aws',
    tags: ['ServiceDiscovery'],
    summary: 'Return an array of all configured AWS regions',
    description: 'Return all configured AWS regions.',
    successDescription: 'Successful operation',
  })
  .output(AwsRegionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServiceDiscoveryAws = os
  .route({
    method: 'POST',
    path: '/service_discovery/aws',
    tags: ['ServiceDiscovery'],
    summary: 'Add a new AWS region',
    description:
      'Add a new AWS region.\nCredentials are not required in case Dataplane API is running in an EC2 instance with proper IAM role attached.',
    successStatus: 201,
    successDescription: 'Resource created',
  })
  .input(AwsRegionSchema)
  .output(AwsRegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceDiscoveryAwsId = os
  .route({
    method: 'GET',
    path: '/service_discovery/aws/{id}',
    tags: ['ServiceDiscovery'],
    summary: 'Return an AWS region',
    description: "Return one AWS Region configuration by it's id.",
    successDescription: 'Successful operation',
  })
  .input(v.object({ id: v.string() }))
  .output(AwsRegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServiceDiscoveryAwsId = os
  .route({
    method: 'PUT',
    path: '/service_discovery/aws/{id}',
    tags: ['ServiceDiscovery'],
    summary: 'Replace an AWS region',
    description: 'Replace an AWS region configuration by its id.',
    successDescription: 'Resource updated',
  })
  .input(
    v.object({
      id: v.string(),
      access_key_id: v.optional(v.pipe(v.string(), v.description('AWS Access Key ID.'))),
      allowlist: v.optional(
        v.pipe(
          v.array(AwsFiltersSchema),
          v.description('Specify the AWS filters used to filter the EC2 instances to add'),
        ),
      ),
      denylist: v.optional(
        v.pipe(
          v.array(AwsFiltersSchema),
          v.description('Specify the AWS filters used to filter the EC2 instances to ignore'),
        ),
      ),
      description: v.optional(v.string()),
      enabled: v.boolean(),
      ipv4_address: v.pipe(
        v.picklist(['private', 'public']),
        v.description(
          'Select which IPv4 address the Service Discovery has to use for the backend server entry',
        ),
      ),
      name: v.string(),
      region: v.string(),
      retry_timeout: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Duration in seconds in-between data pulling requests to the AWS region'),
      ),
      secret_access_key: v.optional(v.pipe(v.string(), v.description('AWS Secret Access Key.'))),
      server_slots_base: v.optional(v.optional(v.pipe(v.number(), v.integer()), 10)),
      server_slots_growth_increment: v.optional(v.pipe(v.number(), v.integer())),
      server_slots_growth_type: v.optional(
        v.optional(v.picklist(['linear', 'exponential']), 'exponential'),
      ),
    }),
  )
  .output(AwsRegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServiceDiscoveryAwsId = os
  .route({
    method: 'DELETE',
    path: '/service_discovery/aws/{id}',
    tags: ['ServiceDiscovery'],
    summary: 'Delete an AWS region',
    description: "Delete an AWS region configuration by it's id.",
    successStatus: 204,
    successDescription: 'Resource deleted',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceDiscoveryConsul = os
  .route({
    method: 'GET',
    path: '/service_discovery/consul',
    tags: ['ServiceDiscovery'],
    summary: 'Return an array of all configured Consul servers',
    description: 'Returns all configured Consul servers.',
    successDescription: 'Successful operation',
  })
  .output(ConsulsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServiceDiscoveryConsul = os
  .route({
    method: 'POST',
    path: '/service_discovery/consul',
    tags: ['ServiceDiscovery'],
    summary: 'Add a new Consul server',
    description: 'Adds a new Consul server.',
    successStatus: 201,
    successDescription: 'Consul created',
  })
  .input(ConsulSchema)
  .output(ConsulSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceDiscoveryConsulId = os
  .route({
    method: 'GET',
    path: '/service_discovery/consul/{id}',
    tags: ['ServiceDiscovery'],
    summary: 'Return one Consul server',
    description: "Returns one Consul server configuration by it's id.",
    successDescription: 'Successful operation',
  })
  .input(v.object({ id: v.string() }))
  .output(ConsulSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServiceDiscoveryConsulId = os
  .route({
    method: 'PUT',
    path: '/service_discovery/consul/{id}',
    tags: ['ServiceDiscovery'],
    summary: 'Replace a Consul server',
    description: "Replaces a Consul server configuration by it's id.",
    successDescription: 'Consul server replaced',
  })
  .input(
    v.object({
      id: v.string(),
      address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      defaults: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Name of the defaults section to be used in backends created by this service',
          ),
        ),
      ),
      description: v.optional(v.string()),
      enabled: v.boolean(),
      health_check_policy: v.optional(
        v.pipe(
          v.optional(v.picklist(['none', 'any', 'all', 'min']), 'none'),
          v.description(
            "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
          ),
        ),
      ),
      health_check_policy_min: v.optional(v.pipe(v.number(), v.integer())),
      mode: v.optional(v.optional(v.picklist(['http', 'https']), 'http')),
      name: v.optional(v.string()),
      namespace: v.optional(v.string()),
      port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
      retry_timeout: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Duration in seconds in-between data pulling requests to the consul server'),
      ),
      server_slots_base: v.optional(v.optional(v.pipe(v.number(), v.integer()), 10)),
      server_slots_growth_increment: v.optional(v.pipe(v.number(), v.integer())),
      server_slots_growth_type: v.optional(
        v.optional(v.picklist(['linear', 'exponential']), 'exponential'),
      ),
      service_allowlist: v.optional(v.array(v.pipe(v.string(), v.regex(/^[^\s]+$/)))),
      service_denylist: v.optional(v.array(v.pipe(v.string(), v.regex(/^[^\s]+$/)))),
      service_name_regexp: v.optional(
        v.pipe(v.string(), v.description('Regular expression used to filter services by name.')),
      ),
      token: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    }),
  )
  .output(ConsulSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServiceDiscoveryConsulId = os
  .route({
    method: 'DELETE',
    path: '/service_discovery/consul/{id}',
    tags: ['ServiceDiscovery'],
    summary: 'Delete a Consul server',
    description: "Deletes a Consul server configuration by it's id.",
    successStatus: 204,
    successDescription: 'Consul server deleted',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
