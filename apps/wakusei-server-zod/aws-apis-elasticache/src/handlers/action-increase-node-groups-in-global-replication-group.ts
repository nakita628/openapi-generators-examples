import { os } from '@orpc/server'
import * as z from 'zod'
import { RegionalConfigurationSchema } from '../components'

export const getActionIncreaseNodeGroupsInGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    description: 'Increase the number of node groups in the Global datastore',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalReplicationGroupId: z.string(),
      NodeGroupCount: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      RegionalConfigurations: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(RegionalConfigurationSchema, z.any())),
        )
        .exactOptional(),
      ApplyImmediately: z.stringbool(),
      Action: z.literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionIncreaseNodeGroupsInGlobalReplicationGroup = os
  .route({
    method: 'POST',
    path: '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    description: 'Increase the number of node groups in the Global datastore',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
