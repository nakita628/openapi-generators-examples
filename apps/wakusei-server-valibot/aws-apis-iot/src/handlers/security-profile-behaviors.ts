import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      behaviors: v.pipe(
        v.pipe(v.array(BehaviorSchema), v.maxLength(100)),
        v.description(
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        ),
      ),
    }),
  )
  .output(ValidateSecurityProfileBehaviorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
