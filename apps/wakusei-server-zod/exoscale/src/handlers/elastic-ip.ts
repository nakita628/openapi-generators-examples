import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ElasticIpHealthcheckSchema,
  ElasticIpSchema,
  InstanceRefSchema,
  LabelsSchema,
  OperationSchema,
} from '../components'

export const getElasticIp = os
  .route({
    method: 'GET',
    path: '/elastic-ip',
    tags: ['elastic-ip'],
    summary: 'List Elastic IPs',
    successDescription: '200',
  })
  .output(z.object({ 'elastic-ips': z.array(ElasticIpSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postElasticIp = os
  .route({
    method: 'POST',
    path: '/elastic-ip',
    tags: ['elastic-ip'],
    summary: 'Create an Elastic IP',
    successDescription: '200',
  })
  .input(
    z.object({
      addressfamily: z
        .enum(['inet4', 'inet6'])
        .meta({ description: 'Elastic IP address family (default: :inet4)' })
        .exactOptional(),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Elastic IP description' })
        .exactOptional(),
      healthcheck: ElasticIpHealthcheckSchema.meta({
        description: 'Elastic IP healthcheck',
      }).exactOptional(),
      labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteElasticIpIdField = os
  .route({
    method: 'DELETE',
    path: '/elastic-ip/{id}/{field}',
    tags: ['elastic-ip'],
    summary: 'Reset an Elastic IP field to its default value',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid(), field: z.literal('description') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putElasticIpIdDetach = os
  .route({
    method: 'PUT',
    path: '/elastic-ip/{id}:detach',
    tags: ['elastic-ip'],
    summary: 'Detach a Compute instance from an Elastic IP',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid(), instance: InstanceRefSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putElasticIpIdAttach = os
  .route({
    method: 'PUT',
    path: '/elastic-ip/{id}:attach',
    tags: ['elastic-ip'],
    summary: 'Attach a Compute instance to an Elastic IP',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid(), instance: InstanceRefSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getElasticIpId = os
  .route({
    method: 'GET',
    path: '/elastic-ip/{id}',
    tags: ['elastic-ip'],
    summary: 'Retrieve Elastic IP details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(ElasticIpSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putElasticIpId = os
  .route({
    method: 'PUT',
    path: '/elastic-ip/{id}',
    tags: ['elastic-ip'],
    summary: 'Update an Elastic IP',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Elastic IP description' })
        .exactOptional(),
      healthcheck: ElasticIpHealthcheckSchema.exactOptional(),
      labels: LabelsSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteElasticIpId = os
  .route({
    method: 'DELETE',
    path: '/elastic-ip/{id}',
    tags: ['elastic-ip'],
    summary: 'Delete an Elastic IP',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
