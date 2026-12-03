import { os } from '@orpc/server'
import * as z from 'zod'
import { InstanceTypeSchema } from '../components'

export const getInstanceTypeId = os
  .route({
    method: 'GET',
    path: '/instance-type/{id}',
    tags: ['instance-type'],
    summary: 'Retrieve Instance Type details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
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
  .output(z.object({ 'instance-types': z.array(InstanceTypeSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
