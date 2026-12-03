import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EmptySchema,
  InstanceRefSchema,
  LabelsSchema,
  ListRouteEntrySchema,
  ListSubnetEntrySchema,
  ListVpcEntrySchema,
  OperationSchema,
  RouteSchema,
  SubnetSchema,
  VpcSchema,
} from '../components'

export const putVpcVpcIdSubnetSubnetIdAttach = os
  .route({
    method: 'PUT',
    path: '/vpc/{vpc-id}/subnet/{subnet-id}/attach',
    tags: ['vpc-subnet'],
    summary: '[BETA] Attach a Compute instance to a Subnet',
    successDescription: '200',
  })
  .input(
    z.object({
      'vpc-id': z.uuid(),
      'subnet-id': z.uuid(),
      instance: InstanceRefSchema,
      ipv4: z.ipv4().meta({ description: 'Instance IPv4' }).exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVpcVpcIdRoute = os
  .route({
    method: 'GET',
    path: '/vpc/{vpc-id}/route',
    tags: ['vpc-route'],
    summary: '[BETA] List VPC routes',
    successDescription: '200',
  })
  .input(z.object({ 'vpc-id': z.uuid() }))
  .output(z.object({ routes: z.array(ListRouteEntrySchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVpc = os
  .route({
    method: 'GET',
    path: '/vpc',
    tags: ['vpc-management'],
    summary: '[BETA] List VPCs',
    successDescription: '200',
  })
  .output(z.object({ vpcs: z.array(ListVpcEntrySchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVpc = os
  .route({
    method: 'POST',
    path: '/vpc',
    tags: ['vpc-management'],
    summary: '[BETA] Create a VPC',
    successDescription: '200',
  })
  .input(
    z.object({
      name: z.string().min(1).max(255).meta({ description: 'VPC name' }),
      description: z.string().max(4096).meta({ description: 'VPC description' }).exactOptional(),
      labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVpcVpcIdSubnetSubnetIdRoute = os
  .route({
    method: 'GET',
    path: '/vpc/{vpc-id}/subnet/{subnet-id}/route',
    tags: ['vpc-route'],
    summary: '[BETA] List Subnet routes',
    successDescription: '200',
  })
  .input(z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() }))
  .output(z.object({ routes: z.array(ListRouteEntrySchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVpcVpcIdSubnetSubnetIdRoute = os
  .route({
    method: 'POST',
    path: '/vpc/{vpc-id}/subnet/{subnet-id}/route',
    tags: ['vpc-route'],
    summary: '[BETA] Create a route',
    successDescription: '200',
  })
  .input(
    z.object({
      'vpc-id': z.uuid(),
      'subnet-id': z.uuid(),
      description: z.string().max(4096).meta({ description: 'Route description' }).exactOptional(),
      destination: z.string().meta({ description: 'Route destination CIDR' }),
      target: z.string().meta({ description: 'Route target' }),
    }),
  )
  .output(RouteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVpcVpcIdSubnet = os
  .route({
    method: 'GET',
    path: '/vpc/{vpc-id}/subnet',
    tags: ['vpc-subnet'],
    summary: '[BETA] List Subnets',
    successDescription: '200',
  })
  .input(z.object({ 'vpc-id': z.uuid() }))
  .output(z.object({ subnets: z.array(ListSubnetEntrySchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVpcVpcIdSubnet = os
  .route({
    method: 'POST',
    path: '/vpc/{vpc-id}/subnet',
    tags: ['vpc-subnet'],
    summary: '[BETA] Create a Subnet',
    successDescription: '200',
  })
  .input(
    z.object({
      'vpc-id': z.uuid(),
      name: z.string().min(1).max(255).meta({ description: 'Subnet name' }),
      description: z.string().max(4096).meta({ description: 'Subnet description' }).exactOptional(),
      labels: LabelsSchema.exactOptional(),
      addressfamily: z.literal('inet4').meta({ description: 'Subnet address family' }),
      'address-space': z.literal('private').meta({ description: 'Subnet address space' }),
      'ipv4-block': z.string().meta({ description: 'Subnet ipv4 CIDR' }).exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVpcVpcIdSubnetSubnetIdRouteId = os
  .route({
    method: 'DELETE',
    path: '/vpc/{vpc-id}/subnet/{subnet-id}/route/{id}',
    tags: ['vpc-route'],
    summary: '[BETA] Delete a route',
    successDescription: '200',
  })
  .input(z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid(), id: z.uuid() }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVpcVpcIdSubnetId = os
  .route({
    method: 'GET',
    path: '/vpc/{vpc-id}/subnet/{id}',
    tags: ['vpc-subnet'],
    summary: '[BETA] Retrieve Subnet details',
    successDescription: '200',
  })
  .input(z.object({ 'vpc-id': z.uuid(), id: z.uuid() }))
  .output(SubnetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVpcVpcIdSubnetId = os
  .route({
    method: 'PUT',
    path: '/vpc/{vpc-id}/subnet/{id}',
    tags: ['vpc-subnet'],
    summary: '[BETA] Update a Subnet',
    successDescription: '200',
  })
  .input(
    z.object({
      'vpc-id': z.uuid(),
      id: z.uuid(),
      name: z
        .string()
        .min(1)
        .max(255)
        .nullable()
        .meta({ description: 'Subnet name' })
        .exactOptional(),
      description: z
        .string()
        .max(4096)
        .nullable()
        .meta({ description: 'Subnet description' })
        .exactOptional(),
      labels: LabelsSchema.exactOptional(),
      'ipv4-block': z.string().nullable().meta({ description: 'Subnet CIDR' }).exactOptional(),
    }),
  )
  .output(SubnetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVpcVpcIdSubnetId = os
  .route({
    method: 'DELETE',
    path: '/vpc/{vpc-id}/subnet/{id}',
    tags: ['vpc-subnet'],
    summary: '[BETA] Delete a Subnet',
    successDescription: '200',
  })
  .input(z.object({ 'vpc-id': z.uuid(), id: z.uuid() }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVpcVpcIdSubnetSubnetIdDetach = os
  .route({
    method: 'PUT',
    path: '/vpc/{vpc-id}/subnet/{subnet-id}/detach',
    tags: ['vpc-subnet'],
    summary: '[BETA] Detach a Compute instance from a Subnet',
    successDescription: '200',
  })
  .input(z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid(), instance: InstanceRefSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVpcId = os
  .route({
    method: 'GET',
    path: '/vpc/{id}',
    tags: ['vpc-management'],
    summary: '[BETA] Retrieve VPC details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(VpcSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVpcId = os
  .route({
    method: 'PUT',
    path: '/vpc/{id}',
    tags: ['vpc-management'],
    summary: '[BETA] Update a VPC',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      name: z.string().min(1).max(255).nullable().meta({ description: 'VPC name' }).exactOptional(),
      description: z
        .string()
        .max(4096)
        .nullable()
        .meta({ description: 'VPC description' })
        .exactOptional(),
      labels: LabelsSchema.exactOptional(),
    }),
  )
  .output(VpcSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVpcId = os
  .route({
    method: 'DELETE',
    path: '/vpc/{id}',
    tags: ['vpc-management'],
    summary: '[BETA] Delete a VPC',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
