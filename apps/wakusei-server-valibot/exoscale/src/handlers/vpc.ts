import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'vpc-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'subnet-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      instance: InstanceRefSchema,
      ipv4: v.optional(v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Instance IPv4'))),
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
  .input(
    v.object({
      'vpc-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ routes: v.array(ListRouteEntrySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVpc = os
  .route({
    method: 'GET',
    path: '/vpc',
    tags: ['vpc-management'],
    summary: '[BETA] List VPCs',
    successDescription: '200',
  })
  .output(v.partial(v.object({ vpcs: v.array(ListVpcEntrySchema) })))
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
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('VPC name'),
      ),
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('VPC description')),
      ),
      labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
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
  .input(
    v.object({
      'vpc-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'subnet-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ routes: v.array(ListRouteEntrySchema) })))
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
    v.object({
      'vpc-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'subnet-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Route description')),
      ),
      destination: v.pipe(v.string(), v.description('Route destination CIDR')),
      target: v.pipe(v.string(), v.description('Route target')),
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
  .input(
    v.object({
      'vpc-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ subnets: v.array(ListSubnetEntrySchema) })))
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
    v.object({
      'vpc-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Subnet name'),
      ),
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Subnet description')),
      ),
      labels: v.optional(LabelsSchema),
      addressfamily: v.pipe(v.literal('inet4'), v.description('Subnet address family')),
      'address-space': v.pipe(v.literal('private'), v.description('Subnet address space')),
      'ipv4-block': v.optional(v.pipe(v.string(), v.description('Subnet ipv4 CIDR'))),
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
    v.object({
      'vpc-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'subnet-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
  .input(
    v.object({
      'vpc-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      'vpc-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
          v.description('Subnet name'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
          v.description('Subnet description'),
        ),
      ),
      labels: v.optional(LabelsSchema),
      'ipv4-block': v.optional(v.pipe(v.nullable(v.string()), v.description('Subnet CIDR'))),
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
  .input(
    v.object({
      'vpc-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      'vpc-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'subnet-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
          v.description('VPC name'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
          v.description('VPC description'),
        ),
      ),
      labels: v.optional(LabelsSchema),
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
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
