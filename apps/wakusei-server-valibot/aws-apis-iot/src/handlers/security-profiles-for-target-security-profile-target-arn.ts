import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListSecurityProfilesForTargetResponseSchema } from '../components'

export const getSecurityProfilesForTargetSecurityProfileTargetArn = os
  .route({
    method: 'GET',
    path: '/security-profiles-for-target#securityProfileTargetArn',
    description:
      '<p>Lists the Device Defender security profiles attached to a target (thing group).</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListSecurityProfilesForTarget</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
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
      recursive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      securityProfileTargetArn: v.string(),
    }),
  )
  .output(ListSecurityProfilesForTargetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
