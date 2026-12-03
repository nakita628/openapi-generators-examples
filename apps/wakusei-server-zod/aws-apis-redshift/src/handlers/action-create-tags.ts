import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCreateTags = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTags',
    description:
      '<p>Adds tags to a cluster.</p> <p>A resource can have up to 50 tags. If you try to create more than 50 tags for a resource, you will receive an error and the attempt will fail.</p> <p>If you specify a key that already exists for the resource, the value for that key will be updated with the new value.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceName: z.string().max(2147483647),
      Tags: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      ),
      Action: z.literal('CreateTags'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTags = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTags',
    description:
      '<p>Adds tags to a cluster.</p> <p>A resource can have up to 50 tags. If you try to create more than 50 tags for a resource, you will receive an error and the attempt will fail.</p> <p>If you specify a key that already exists for the resource, the value for that key will be updated with the new value.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateTags'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
