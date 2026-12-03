import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

export const getActionCreateVerifiedAccessInstance = os
  .route({
    method: 'GET',
    path: '/#Action=CreateVerifiedAccessInstance',
    description:
      'An Amazon Web Services Verified Access instance is a regional entity that evaluates application requests and grants access only when your security requirements are met.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Description: z.string().exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateVerifiedAccessInstance'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateVerifiedAccessInstance = os
  .route({
    method: 'POST',
    path: '/#Action=CreateVerifiedAccessInstance',
    description:
      'An Amazon Web Services Verified Access instance is a regional entity that evaluates application requests and grants access only when your security requirements are met.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateVerifiedAccessInstance'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
