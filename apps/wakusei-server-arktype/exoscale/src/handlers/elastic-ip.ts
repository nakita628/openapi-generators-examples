import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type({ 'elastic-ips?': type(ElasticIpSchema).array() }))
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
    type({
      'addressfamily?': type("'inet4' | 'inet6'").describe(
        'Elastic IP address family (default: :inet4)',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Elastic IP description'),
      'healthcheck?': ElasticIpHealthcheckSchema.describe('Elastic IP healthcheck'),
      'labels?': LabelsSchema.describe('Resource labels'),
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
  .input(type({ id: type('string.uuid'), field: type("'description'") }))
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
  .input(type({ id: type('string.uuid'), instance: InstanceRefSchema }))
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
  .input(type({ id: type('string.uuid'), instance: InstanceRefSchema }))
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Elastic IP description'),
      'healthcheck?': ElasticIpHealthcheckSchema,
      'labels?': LabelsSchema,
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
  .input(type({ id: type('string.uuid') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
