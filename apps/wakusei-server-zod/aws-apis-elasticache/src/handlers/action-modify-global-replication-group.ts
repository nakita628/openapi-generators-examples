import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyGlobalReplicationGroup',
    description: 'Modifies the settings for a Global datastore.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalReplicationGroupId: z.string(),
      ApplyImmediately: z.stringbool(),
      CacheNodeType: z.string().exactOptional(),
      EngineVersion: z.string().exactOptional(),
      CacheParameterGroupName: z.string().exactOptional(),
      GlobalReplicationGroupDescription: z.string().exactOptional(),
      AutomaticFailoverEnabled: z.stringbool().exactOptional(),
      Action: z.literal('ModifyGlobalReplicationGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyGlobalReplicationGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyGlobalReplicationGroup',
    description: 'Modifies the settings for a Global datastore.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyGlobalReplicationGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
