import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'access_key_id?': type('string').describe('AWS Access Key ID.'),
      'allowlist?': type(AwsFiltersSchema)
        .array()
        .describe('Specify the AWS filters used to filter the EC2 instances to add'),
      'denylist?': type(AwsFiltersSchema)
        .array()
        .describe('Specify the AWS filters used to filter the EC2 instances to ignore'),
      'description?': type('string'),
      enabled: type('boolean'),
      ipv4_address: type("'private' | 'public'").describe(
        'Select which IPv4 address the Service Discovery has to use for the backend server entry',
      ),
      name: type('string'),
      region: type('string'),
      retry_timeout: type('number.integer >= 1').describe(
        'Duration in seconds in-between data pulling requests to the AWS region',
      ),
      'secret_access_key?': type('string').describe('AWS Secret Access Key.'),
      'server_slots_base?': type('number.integer'),
      'server_slots_growth_increment?': type('number.integer'),
      'server_slots_growth_type?': type("'linear' | 'exponential'"),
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      address: type('string').and(/^[^\s]+$/),
      'defaults?': type('string').describe(
        'Name of the defaults section to be used in backends created by this service',
      ),
      'description?': type('string'),
      enabled: type('boolean'),
      'health_check_policy?': type("'none' | 'any' | 'all' | 'min'").describe(
        "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
      ),
      'health_check_policy_min?': type('number.integer'),
      'mode?': type("'http' | 'https'"),
      'name?': type('string'),
      'namespace?': type('string'),
      port: type('number.integer >= 1 & number.integer <= 65535'),
      retry_timeout: type('number.integer >= 1').describe(
        'Duration in seconds in-between data pulling requests to the consul server',
      ),
      'server_slots_base?': type('number.integer'),
      'server_slots_growth_increment?': type('number.integer'),
      'server_slots_growth_type?': type("'linear' | 'exponential'"),
      'service_allowlist?': type(type('string').and(/^[^\s]+$/)).array(),
      'service_denylist?': type(type('string').and(/^[^\s]+$/)).array(),
      'service_name_regexp?': type('string').describe(
        'Regular expression used to filter services by name.',
      ),
      'token?': type('string').and(/^[^\s]+$/),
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
