import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyInstanceEventStartTime = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyInstanceEventStartTime',
    description: 'Modifies the start time for a scheduled Amazon EC2 instance event.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      InstanceId: z.string(),
      InstanceEventId: z.string(),
      NotBefore: z.iso.datetime({ offset: true }),
      Action: z.literal('ModifyInstanceEventStartTime'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyInstanceEventStartTime = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyInstanceEventStartTime',
    description: 'Modifies the start time for a scheduled Amazon EC2 instance event.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyInstanceEventStartTime'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
