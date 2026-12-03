import { os } from '@orpc/server'
import * as v from 'valibot'
import { VpcFlowLogIdSchema } from '../components'

export const getActionDeleteFlowLogs = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteFlowLogs',
    description: 'Deletes one or more flow logs.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      FlowLogId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([VpcFlowLogIdSchema, v.any()])),
      ),
      Action: v.literal('DeleteFlowLogs'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('DeleteFlowLogs'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
