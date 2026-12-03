import { os } from '@orpc/server'
import * as z from 'zod'
import { BehaviorSchema, ValidateSecurityProfileBehaviorsResponseSchema } from '../components'

export const postSecurityProfileBehaviorsValidate = os
  .route({
    method: 'POST',
    path: '/security-profile-behaviors/validate',
    description:
      '<p>Validates a Device Defender security profile behaviors specification.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ValidateSecurityProfileBehaviors</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      behaviors: z
        .array(BehaviorSchema)
        .max(100)
        .meta({
          description:
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        }),
    }),
  )
  .output(ValidateSecurityProfileBehaviorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
