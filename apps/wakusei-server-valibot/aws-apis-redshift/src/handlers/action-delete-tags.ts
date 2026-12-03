import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionDeleteTags = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTags',
    description:
      'Deletes tags from a resource. You must provide the ARN of the resource from which you want to delete the tag or tags.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      TagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
      Action: v.literal('DeleteTags'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTags = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTags',
    description:
      'Deletes tags from a resource. You must provide the ARN of the resource from which you want to delete the tag or tags.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteTags'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
