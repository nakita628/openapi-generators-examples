import { os } from '@orpc/server'
import * as z from 'zod'
import { GlobalAlertSchema } from '../components'

export const getGlobalAlerts = os
  .route({
    method: 'GET',
    path: '/GlobalAlerts/',
    tags: [''],
    description:
      'Gets any active global alert for display in the forum banners, help pages, etc. Usually used for DOC alerts.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(z.object({ includestreaming: z.stringbool().exactOptional() }))
  .output(
    z.object({
      Response: z.array(GlobalAlertSchema).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
