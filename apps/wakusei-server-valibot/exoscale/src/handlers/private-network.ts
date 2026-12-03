import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ip: v.optional(
        v.pipe(
          v.pipe(v.string(), v.ipv4()),
          v.description('Static IP address lease for the corresponding network interface'),
        ),
      ),
      instance: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Instance ID'),
            ),
          }),
        ),
        v.description('Compute instance'),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ip: v.optional(
        v.pipe(
          v.pipe(v.string(), v.ipv4()),
          v.description('Static IP address lease for the corresponding network interface'),
        ),
      ),
      instance: v.optional(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Instance ID'),
          ),
        }),
      ),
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
  .output(v.partial(v.object({ 'private-networks': v.array(PrivateNetworkSchema) })))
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
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Private Network name'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Private Network description'),
        ),
      ),
      netmask: v.optional(
        v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network netmask')),
      ),
      'start-ip': v.optional(
        v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network start IP address')),
      ),
      'end-ip': v.optional(
        v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network end IP address')),
      ),
      labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
      options: v.optional(v.pipe(PrivateNetworkOptionsSchema, v.description('DHCP options'))),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      instance: InstanceSchema,
    }),
  )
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
          v.description('Private Network name'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Private Network description'),
        ),
      ),
      netmask: v.optional(
        v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network netmask')),
      ),
      'start-ip': v.optional(
        v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network start IP address')),
      ),
      'end-ip': v.optional(
        v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network end IP address')),
      ),
      labels: v.optional(LabelsSchema),
      options: v.optional(PrivateNetworkOptionsSchema),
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

export const deletePrivateNetworkIdField = os
  .route({
    method: 'DELETE',
    path: '/private-network/{id}/{field}',
    tags: ['private-network'],
    summary: 'Reset Private Network field',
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
      field: v.literal('labels'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
