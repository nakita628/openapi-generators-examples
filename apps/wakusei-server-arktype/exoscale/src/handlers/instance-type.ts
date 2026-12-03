import { os } from '@orpc/server'
import { type } from 'arktype'
import { InstanceTypeSchema } from '../components'

export const getInstanceTypeId = os
  .route({
    method: 'GET',
    path: '/instance-type/{id}',
    tags: ['instance-type'],
    summary: 'Retrieve Instance Type details',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
  .output(InstanceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceType = os
  .route({
    method: 'GET',
    path: '/instance-type',
    tags: ['instance-type'],
    summary: 'List Compute instance Types',
    successDescription: '200',
  })
  .output(type({ 'instance-types?': type(InstanceTypeSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
