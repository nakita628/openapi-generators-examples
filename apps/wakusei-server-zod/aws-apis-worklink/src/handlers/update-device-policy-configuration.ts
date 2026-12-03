import { os } from '@orpc/server'
import * as z from 'zod'
import { UpdateDevicePolicyConfigurationResponseSchema } from '../components'

export const postUpdateDevicePolicyConfiguration = os
  .route({
    method: 'POST',
    path: '/updateDevicePolicyConfiguration',
    description: 'Updates the device policy configuration for the fleet.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      DeviceCaCertificate: z
        .string()
        .regex(
          /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
        )
        .min(1)
        .max(32768)
        .meta({
          description:
            'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateDevicePolicyConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
