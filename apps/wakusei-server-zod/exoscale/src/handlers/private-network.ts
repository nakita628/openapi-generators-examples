import { os } from '@orpc/server'
import * as z from 'zod'
import {
  InstanceSchema,
  LabelsSchema,
  OperationSchema,
  PrivateNetworkOptionsSchema,
  PrivateNetworkSchema,
} from '../components'

export const putPrivateNetworkIdAttach = os
  .route({
    method: 'PUT',
    path: '/private-network/{id}:attach',
    tags: ['private-network'],
    summary: 'Attach a Compute instance to a Private Network',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      ip: z
        .ipv4()
        .meta({ description: 'Static IP address lease for the corresponding network interface' })
        .exactOptional(),
      instance: z
        .object({ id: z.uuid().meta({ description: 'Instance ID' }).exactOptional() })
        .meta({ description: 'Compute instance' }),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPrivateNetworkIdUpdateIp = os
  .route({
    method: 'PUT',
    path: '/private-network/{id}:update-ip',
    tags: ['private-network'],
    summary: 'Update the IP address of an instance attached to a managed private network',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      ip: z
        .ipv4()
        .meta({ description: 'Static IP address lease for the corresponding network interface' })
        .exactOptional(),
      instance: z.object({ id: z.uuid().meta({ description: 'Instance ID' }) }).exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivateNetwork = os
  .route({
    method: 'GET',
    path: '/private-network',
    tags: ['private-network'],
    summary: 'List Private Networks',
    successDescription: '200',
  })
  .output(z.object({ 'private-networks': z.array(PrivateNetworkSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrivateNetwork = os
  .route({
    method: 'POST',
    path: '/private-network',
    tags: ['private-network'],
    summary: 'Create a Private Network',
    successDescription: '200',
  })
  .input(
    z.object({
      name: z.string().min(1).max(255).meta({ description: 'Private Network name' }),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Private Network description' })
        .exactOptional(),
      netmask: z.ipv4().meta({ description: 'Private Network netmask' }).exactOptional(),
      'start-ip': z
        .ipv4()
        .meta({ description: 'Private Network start IP address' })
        .exactOptional(),
      'end-ip': z.ipv4().meta({ description: 'Private Network end IP address' }).exactOptional(),
      labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      options: PrivateNetworkOptionsSchema.meta({ description: 'DHCP options' }).exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPrivateNetworkIdDetach = os
  .route({
    method: 'PUT',
    path: '/private-network/{id}:detach',
    tags: ['private-network'],
    summary: 'Detach a Compute instance from a Private Network',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid(), instance: InstanceSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivateNetworkId = os
  .route({
    method: 'GET',
    path: '/private-network/{id}',
    tags: ['private-network'],
    summary: 'Retrieve Private Network details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(PrivateNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPrivateNetworkId = os
  .route({
    method: 'PUT',
    path: '/private-network/{id}',
    tags: ['private-network'],
    summary: 'Update a Private Network',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      name: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'Private Network name' })
        .exactOptional(),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Private Network description' })
        .exactOptional(),
      netmask: z.ipv4().meta({ description: 'Private Network netmask' }).exactOptional(),
      'start-ip': z
        .ipv4()
        .meta({ description: 'Private Network start IP address' })
        .exactOptional(),
      'end-ip': z.ipv4().meta({ description: 'Private Network end IP address' }).exactOptional(),
      labels: LabelsSchema.exactOptional(),
      options: PrivateNetworkOptionsSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrivateNetworkId = os
  .route({
    method: 'DELETE',
    path: '/private-network/{id}',
    tags: ['private-network'],
    summary: 'Delete a Private Network',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrivateNetworkIdField = os
  .route({
    method: 'DELETE',
    path: '/private-network/{id}/{field}',
    tags: ['private-network'],
    summary: 'Reset Private Network field',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid(), field: z.literal('labels') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
