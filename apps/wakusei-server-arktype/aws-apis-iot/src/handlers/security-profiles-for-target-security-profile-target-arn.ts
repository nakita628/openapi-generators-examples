import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      securityProfileTargetArn: type('string'),
    }),
  )
  .output(ListSecurityProfilesForTargetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
