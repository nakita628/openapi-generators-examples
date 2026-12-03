import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionDecreaseNodeGroupsInGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
    description: 'Decreases the number of node groups in a Global datastore',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalReplicationGroupId: z.string(),
      NodeGroupCount: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      GlobalNodeGroupsToRemove: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      GlobalNodeGroupsToRetain: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      ApplyImmediately: z.stringbool(),
      Action: z.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDecreaseNodeGroupsInGlobalReplicationGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
    description: 'Decreases the number of node groups in a Global datastore',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
