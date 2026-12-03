import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ResourceName: z.string().max(2147483647),
      TagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      ),
      Action: z.literal('DeleteTags'),
      Version: z.literal('2012-12-01'),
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
  .input(z.object({ Action: z.literal('DeleteTags'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
