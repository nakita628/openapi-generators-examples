import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  InstancePoolSchema,
  LabelsSchema,
  LoadBalancerSchema,
  LoadBalancerServiceHealthcheckSchema,
  LoadBalancerServiceSchema,
  OperationSchema,
} from '../components'

export const getLoadBalancerIdServiceServiceId = os
  .route({
    method: 'GET',
    path: '/load-balancer/{id}/service/{service-id}',
    tags: ['network-load-balancer'],
    summary: 'Retrieve Load Balancer Service details',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'service-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(LoadBalancerServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLoadBalancerIdServiceServiceId = os
  .route({
    method: 'PUT',
    path: '/load-balancer/{id}/service/{service-id}',
    tags: ['network-load-balancer'],
    summary: 'Update a Load Balancer Service',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'service-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Load Balancer Service name'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Load Balancer Service description'),
        ),
      ),
      protocol: v.optional(
        v.pipe(v.picklist(['tcp', 'udp']), v.description('Network traffic protocol')),
      ),
      strategy: v.optional(
        v.pipe(
          v.picklist(['round-robin', 'maglev-hash', 'source-hash']),
          v.description('Load balancing strategy'),
        ),
      ),
      port: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(65535n),
          ),
          v.description("Port exposed on the Load Balancer's public IP"),
        ),
      ),
      'target-port': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(65535n),
          ),
          v.description(
            'Port on which the network traffic will be forwarded to on the receiving instance',
          ),
        ),
      ),
      healthcheck: v.optional(LoadBalancerServiceHealthcheckSchema),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLoadBalancerIdServiceServiceId = os
  .route({
    method: 'DELETE',
    path: '/load-balancer/{id}/service/{service-id}',
    tags: ['network-load-balancer'],
    summary: 'Delete a Load Balancer Service',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'service-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoadBalancer = os
  .route({
    method: 'GET',
    path: '/load-balancer',
    tags: ['network-load-balancer'],
    summary: 'List Load Balancers',
    successDescription: '200',
  })
  .output(v.partial(v.object({ 'load-balancers': v.array(LoadBalancerSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoadBalancer = os
  .route({
    method: 'POST',
    path: '/load-balancer',
    tags: ['network-load-balancer'],
    summary: 'Create a Load Balancer',
    successDescription: '200',
  })
  .input(
    v.object({
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Load Balancer description'),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Load Balancer name'),
      ),
      labels: v.optional(v.pipe(LabelsSchema, v.description('Load balancer labels'))),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLoadBalancerIdField = os
  .route({
    method: 'DELETE',
    path: '/load-balancer/{id}/{field}',
    tags: ['network-load-balancer'],
    summary: 'Reset a Load Balancer field to its default value',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      field: v.picklist(['description', 'labels']),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLoadBalancerIdServiceServiceIdField = os
  .route({
    method: 'DELETE',
    path: '/load-balancer/{id}/service/{service-id}/{field}',
    tags: ['network-load-balancer', 'compute'],
    summary: 'Reset a Load Balancer Service field to its default value',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'service-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      field: v.literal('description'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoadBalancerIdService = os
  .route({
    method: 'POST',
    path: '/load-balancer/{id}/service',
    tags: ['network-load-balancer'],
    summary: 'Add a Load Balancer Service',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Load Balancer Service name'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Load Balancer Service description'),
        ),
      ),
      'instance-pool': InstancePoolSchema,
      protocol: v.pipe(v.picklist(['tcp', 'udp']), v.description('Network traffic protocol')),
      strategy: v.pipe(
        v.picklist(['round-robin', 'maglev-hash', 'source-hash']),
        v.description('Load balancing strategy'),
      ),
      port: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(65535n),
        ),
        v.description("Port exposed on the Load Balancer's public IP"),
      ),
      'target-port': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(65535n),
        ),
        v.description(
          'Port on which the network traffic will be forwarded to on the receiving instance',
        ),
      ),
      healthcheck: LoadBalancerServiceHealthcheckSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLoadBalancerId = os
  .route({
    method: 'GET',
    path: '/load-balancer/{id}',
    tags: ['network-load-balancer'],
    summary: 'Retrieve Load Balancer details',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(LoadBalancerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLoadBalancerId = os
  .route({
    method: 'PUT',
    path: '/load-balancer/{id}',
    tags: ['network-load-balancer'],
    summary: 'Update a Load Balancer',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Load Balancer name'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Load Balancer description'),
        ),
      ),
      labels: v.optional(LabelsSchema),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLoadBalancerId = os
  .route({
    method: 'DELETE',
    path: '/load-balancer/{id}',
    tags: ['network-load-balancer'],
    summary: 'Delete a Load Balancer',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
