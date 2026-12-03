import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.uuid(), 'service-id': z.uuid() }))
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
    z.object({
      id: z.uuid(),
      'service-id': z.uuid(),
      name: z.string().max(255).meta({ description: 'Load Balancer Service name' }).exactOptional(),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Load Balancer Service description' })
        .exactOptional(),
      protocol: z
        .enum(['tcp', 'udp'])
        .meta({ description: 'Network traffic protocol' })
        .exactOptional(),
      strategy: z
        .enum(['round-robin', 'maglev-hash', 'source-hash'])
        .meta({ description: 'Load balancing strategy' })
        .exactOptional(),
      port: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(65535n))
        .meta({ description: "Port exposed on the Load Balancer's public IP" })
        .exactOptional(),
      'target-port': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(65535n))
        .meta({
          description:
            'Port on which the network traffic will be forwarded to on the receiving instance',
        })
        .exactOptional(),
      healthcheck: LoadBalancerServiceHealthcheckSchema.exactOptional(),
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
  .input(z.object({ id: z.uuid(), 'service-id': z.uuid() }))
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
  .output(z.object({ 'load-balancers': z.array(LoadBalancerSchema).exactOptional() }))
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
    z.object({
      description: z
        .string()
        .max(255)
        .meta({ description: 'Load Balancer description' })
        .exactOptional(),
      name: z.string().min(1).max(255).meta({ description: 'Load Balancer name' }),
      labels: LabelsSchema.meta({ description: 'Load balancer labels' }).exactOptional(),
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
  .input(z.object({ id: z.uuid(), field: z.enum(['description', 'labels']) }))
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
  .input(z.object({ id: z.uuid(), 'service-id': z.uuid(), field: z.literal('description') }))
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
    z.object({
      id: z.uuid(),
      name: z.string().min(1).max(255).meta({ description: 'Load Balancer Service name' }),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Load Balancer Service description' })
        .exactOptional(),
      'instance-pool': InstancePoolSchema,
      protocol: z.enum(['tcp', 'udp']).meta({ description: 'Network traffic protocol' }),
      strategy: z
        .enum(['round-robin', 'maglev-hash', 'source-hash'])
        .meta({ description: 'Load balancing strategy' }),
      port: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(65535n))
        .meta({ description: "Port exposed on the Load Balancer's public IP" }),
      'target-port': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(65535n))
        .meta({
          description:
            'Port on which the network traffic will be forwarded to on the receiving instance',
        }),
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
  .input(z.object({ id: z.uuid() }))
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
    z.object({
      id: z.uuid(),
      name: z.string().min(1).max(255).meta({ description: 'Load Balancer name' }).exactOptional(),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Load Balancer description' })
        .exactOptional(),
      labels: LabelsSchema.exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
