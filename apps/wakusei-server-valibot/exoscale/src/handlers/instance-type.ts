import { os } from '@orpc/server'
import * as v from 'valibot'
import { InstanceTypeSchema } from '../components'

export const getInstanceTypeId = os
  .route({
    method: 'GET',
    path: '/instance-type/{id}',
    tags: ['instance-type'],
    summary: 'Retrieve Instance Type details',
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
  .output(v.partial(v.object({ 'instance-types': v.array(InstanceTypeSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
