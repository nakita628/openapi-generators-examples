import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionDecreaseNodeGroupsInGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
    description: 'Decreases the number of node groups in a Global datastore',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GlobalReplicationGroupId: v.string(),
      NodeGroupCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      GlobalNodeGroupsToRemove: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      GlobalNodeGroupsToRetain: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      ApplyImmediately: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      Action: v.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
      Version: v.literal('2015-02-02'),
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
    v.object({
      Action: v.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
