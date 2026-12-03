import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      thingName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
      securityProfileName: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
      behaviorCriteriaType: v.optional(v.picklist(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING'])),
      listSuppressedAlerts: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      verificationState: v.optional(
        v.picklist(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN']),
      ),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
    }),
  )
  .output(ListActiveViolationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
