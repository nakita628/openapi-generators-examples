import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string.uuid'),
      'ip?': type('string.ip.v4').describe(
        'Static IP address lease for the corresponding network interface',
      ),
      instance: type({ 'id?': type('string.uuid').describe('Instance ID') }).describe(
        'Compute instance',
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
    type({
      id: type('string.uuid'),
      'ip?': type('string.ip.v4').describe(
        'Static IP address lease for the corresponding network interface',
      ),
      'instance?': type({ id: type('string.uuid').describe('Instance ID') }),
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
  .output(type({ 'private-networks?': type(PrivateNetworkSchema).array() }))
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
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Private Network name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Private Network description'),
      'netmask?': type('string.ip.v4').describe('Private Network netmask'),
      'start-ip?': type('string.ip.v4').describe('Private Network start IP address'),
      'end-ip?': type('string.ip.v4').describe('Private Network end IP address'),
      'labels?': LabelsSchema.describe('Resource labels'),
      'options?': PrivateNetworkOptionsSchema.describe('DHCP options'),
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
  .input(type({ id: type('string.uuid'), instance: InstanceSchema }))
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Private Network name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Private Network description'),
      'netmask?': type('string.ip.v4').describe('Private Network netmask'),
      'start-ip?': type('string.ip.v4').describe('Private Network start IP address'),
      'end-ip?': type('string.ip.v4').describe('Private Network end IP address'),
      'labels?': LabelsSchema,
      'options?': PrivateNetworkOptionsSchema,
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid'), field: type("'labels'") }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
