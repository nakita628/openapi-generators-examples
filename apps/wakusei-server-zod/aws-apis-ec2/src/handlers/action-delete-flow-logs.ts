import { os } from '@orpc/server'
import * as z from 'zod'
import { VpcFlowLogIdSchema } from '../components'

export const getActionDeleteFlowLogs = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteFlowLogs',
    description: 'Deletes one or more flow logs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      FlowLogId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(VpcFlowLogIdSchema, z.any())),
      ),
      Action: z.literal('DeleteFlowLogs'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteFlowLogs = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteFlowLogs',
    description: 'Deletes one or more flow logs.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteFlowLogs'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
