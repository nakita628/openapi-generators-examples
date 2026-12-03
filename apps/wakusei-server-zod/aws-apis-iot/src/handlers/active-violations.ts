import { os } from '@orpc/server'
import * as z from 'zod'
import { ListActiveViolationsResponseSchema } from '../components'

export const getActiveViolations = os
  .route({
    method: 'GET',
    path: '/active-violations',
    description:
      '<p>Lists the active violations for a given Device Defender security profile.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListActiveViolations</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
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
  .output(ListActiveViolationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
