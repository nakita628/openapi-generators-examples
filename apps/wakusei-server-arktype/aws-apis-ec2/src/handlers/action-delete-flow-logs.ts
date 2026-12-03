import { os } from '@orpc/server'
import { type } from 'arktype'
import { VpcFlowLogIdSchema } from '../components'

export const getActionDeleteFlowLogs = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteFlowLogs',
    description: 'Deletes one or more flow logs.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      FlowLogId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(VpcFlowLogIdSchema).and('unknown')).array(),
      ),
      Action: type("'DeleteFlowLogs'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'DeleteFlowLogs'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
