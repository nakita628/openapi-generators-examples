import { os } from '@orpc/server'
import * as z from 'zod'
import { ListViolationEventsResponseSchema } from '../components'

export const getViolationEventsStartTimeEndTime = os
  .route({
    method: 'GET',
    path: '/violation-events#startTime&endTime',
    description:
      '<p>Lists the Device Defender security profile violations discovered during the given time period. You can use filters to limit the results to those alerts issued for a particular security profile, behavior, or thing (device).</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListViolationEvents</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      startTime: z.iso.datetime({ offset: true }),
      endTime: z.iso.datetime({ offset: true }),
      thingName: z.string().min(1).max(128).exactOptional(),
      securityProfileName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      behaviorCriteriaType: z.enum(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING']).exactOptional(),
      listSuppressedAlerts: z.stringbool().exactOptional(),
      verificationState: z
        .enum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'])
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListViolationEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
