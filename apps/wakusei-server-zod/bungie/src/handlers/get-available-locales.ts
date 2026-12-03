import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetAvailableLocales = os
  .route({
    method: 'GET',
    path: '/GetAvailableLocales/',
    tags: [''],
    description: 'List of available localization cultures',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    z.object({
      Response: z.record(z.string(), z.string()).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
