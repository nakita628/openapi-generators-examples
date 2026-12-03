import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLogsLogId = os
  .route({
    method: 'GET',
    path: '/logs/{log_id}/',
    tags: ['Logs'],
    summary: 'Retrieve a log',
    description:
      "Retrieves the details of a log.\nA log is permanent immutable record of a node's history. A log is created when a user performs one of many actions. See the [actions](#Logs_logs_actions) section for more details.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested log, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
  })
  .input(type({ log_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
