import { os } from '@orpc/server'
import * as z from 'zod'
import { ApplicationsApiUsageSchema, ApplicationsApplicationSchema } from '../components'

export const getAppApiUsageApplicationId = os
  .route({
    method: 'GET',
    path: '/App/ApiUsage/{applicationId}/',
    tags: ['App'],
    description:
      'Get API usage by application for time frame specified. You can go as far back as 30 days ago, and can ask for up to a 48 hour window of time in a single request. You must be authenticated with at least the ReadUserData permission to access this endpoint.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    z.object({
      applicationId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: ApplicationsApiUsageSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppFirstParty = os
  .route({
    method: 'GET',
    path: '/App/FirstParty/',
    tags: ['App'],
    description: 'Get list of applications created by Bungie.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    z.object({
      Response: z.array(ApplicationsApplicationSchema).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
