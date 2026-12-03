import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UpdateDevicePolicyConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const updateDevicePolicyConfigurationRouter = t.router({
  postUpdateDevicePolicyConfiguration: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
