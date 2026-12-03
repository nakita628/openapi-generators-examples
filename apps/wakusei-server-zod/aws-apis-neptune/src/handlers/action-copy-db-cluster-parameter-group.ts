import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCopyDBClusterParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CopyDBClusterParameterGroup',
    description: 'Copies the specified DB cluster parameter group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SourceDBClusterParameterGroupIdentifier: z.string(),
      TargetDBClusterParameterGroupIdentifier: z.string(),
      TargetDBClusterParameterGroupDescription: z.string(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CopyDBClusterParameterGroup'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCopyDBClusterParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CopyDBClusterParameterGroup',
    description: 'Copies the specified DB cluster parameter group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CopyDBClusterParameterGroup'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
