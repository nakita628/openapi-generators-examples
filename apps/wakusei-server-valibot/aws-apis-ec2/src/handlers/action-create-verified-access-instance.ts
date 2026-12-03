import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Description: v.optional(v.string()),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      ClientToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateVerifiedAccessInstance'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('CreateVerifiedAccessInstance'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
