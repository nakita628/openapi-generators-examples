import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'vpc-id': type('string.uuid'),
      'subnet-id': type('string.uuid'),
      instance: InstanceRefSchema,
      'ipv4?': type('string.ip.v4').describe('Instance IPv4'),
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
  .input(type({ 'vpc-id': type('string.uuid') }))
  .output(type({ 'routes?': type(ListRouteEntrySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVpc = os
  .route({
    method: 'GET',
    path: '/vpc',
    tags: ['vpc-management'],
    summary: '[BETA] List VPCs',
    successDescription: '200',
  })
  .output(type({ 'vpcs?': type(ListVpcEntrySchema).array() }))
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
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('VPC name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('VPC description'),
      'labels?': LabelsSchema.describe('Resource labels'),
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
  .input(type({ 'vpc-id': type('string.uuid'), 'subnet-id': type('string.uuid') }))
  .output(type({ 'routes?': type(ListRouteEntrySchema).array() }))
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
    type({
      'vpc-id': type('string.uuid'),
      'subnet-id': type('string.uuid'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('Route description'),
      destination: type('string').describe('Route destination CIDR'),
      target: type('string').describe('Route target'),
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
  .input(type({ 'vpc-id': type('string.uuid') }))
  .output(type({ 'subnets?': type(ListSubnetEntrySchema).array() }))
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
    type({
      'vpc-id': type('string.uuid'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Subnet name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('Subnet description'),
      'labels?': LabelsSchema,
      addressfamily: type("'inet4'").describe('Subnet address family'),
      'address-space': type("'private'").describe('Subnet address space'),
      'ipv4-block?': type('string').describe('Subnet ipv4 CIDR'),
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
  .input(
    type({
      'vpc-id': type('string.uuid'),
      'subnet-id': type('string.uuid'),
      id: type('string.uuid'),
    }),
  )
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
  .input(type({ 'vpc-id': type('string.uuid'), id: type('string.uuid') }))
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
    type({
      'vpc-id': type('string.uuid'),
      id: type('string.uuid'),
      'name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      )
        .or('null')
        .describe('Subnet name'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      )
        .or('null')
        .describe('Subnet description'),
      'labels?': LabelsSchema,
      'ipv4-block?': type('string | null').describe('Subnet CIDR'),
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
  .input(type({ 'vpc-id': type('string.uuid'), id: type('string.uuid') }))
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
  .input(
    type({
      'vpc-id': type('string.uuid'),
      'subnet-id': type('string.uuid'),
      instance: InstanceRefSchema,
    }),
  )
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      )
        .or('null')
        .describe('VPC name'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      )
        .or('null')
        .describe('VPC description'),
      'labels?': LabelsSchema,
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
  .input(type({ id: type('string.uuid') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
