import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string.uuid'), 'service-id': type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'service-id': type('string.uuid'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer Service name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer Service description'),
      'protocol?': type("'tcp' | 'udp'").describe('Network traffic protocol'),
      'strategy?': type("'round-robin' | 'maglev-hash' | 'source-hash'").describe(
        'Load balancing strategy',
      ),
      'port?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe("Port exposed on the Load Balancer's public IP"),
      'target-port?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe(
          'Port on which the network traffic will be forwarded to on the receiving instance',
        ),
      'healthcheck?': LoadBalancerServiceHealthcheckSchema,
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
  .input(type({ id: type('string.uuid'), 'service-id': type('string.uuid') }))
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
  .output(type({ 'load-balancers?': type(LoadBalancerSchema).array() }))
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
    type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer description'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer name'),
      'labels?': LabelsSchema.describe('Load balancer labels'),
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
  .input(type({ id: type('string.uuid'), field: type("'description' | 'labels'") }))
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
    type({
      id: type('string.uuid'),
      'service-id': type('string.uuid'),
      field: type("'description'"),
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
    type({
      id: type('string.uuid'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer Service name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer Service description'),
      'instance-pool': InstancePoolSchema,
      protocol: type("'tcp' | 'udp'").describe('Network traffic protocol'),
      strategy: type("'round-robin' | 'maglev-hash' | 'source-hash'").describe(
        'Load balancing strategy',
      ),
      port: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe("Port exposed on the Load Balancer's public IP"),
      'target-port': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe(
          'Port on which the network traffic will be forwarded to on the receiving instance',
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer description'),
      'labels?': LabelsSchema,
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
  .input(type({ id: type('string.uuid') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
