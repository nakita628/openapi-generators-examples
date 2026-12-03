import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ 'elastic-ips': v.array(ElasticIpSchema) })))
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
    v.partial(
      v.object({
        addressfamily: v.pipe(
          v.picklist(['inet4', 'inet6']),
          v.description('Elastic IP address family (default: :inet4)'),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Elastic IP description'),
        ),
        healthcheck: v.pipe(ElasticIpHealthcheckSchema, v.description('Elastic IP healthcheck')),
        labels: v.pipe(LabelsSchema, v.description('Resource labels')),
      }),
    ),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      field: v.literal('description'),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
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

export const putElasticIpIdAttach = os
  .route({
    method: 'PUT',
    path: '/elastic-ip/{id}:attach',
    tags: ['elastic-ip'],
    summary: 'Attach a Compute instance to an Elastic IP',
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
      instance: InstanceRefSchema,
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Elastic IP description')),
      ),
      healthcheck: v.optional(ElasticIpHealthcheckSchema),
      labels: v.optional(LabelsSchema),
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
