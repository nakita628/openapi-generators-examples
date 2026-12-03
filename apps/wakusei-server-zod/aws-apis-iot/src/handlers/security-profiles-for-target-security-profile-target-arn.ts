import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      recursive: z.stringbool().exactOptional(),
      securityProfileTargetArn: z.string(),
    }),
  )
  .output(ListSecurityProfilesForTargetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
