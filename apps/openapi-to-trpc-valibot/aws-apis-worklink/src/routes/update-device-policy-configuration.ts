import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UpdateDevicePolicyConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const updateDevicePolicyConfigurationRouter = t.router({
  postUpdateDevicePolicyConfiguration: t.procedure
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        DeviceCaCertificate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(32768),
            ),
            v.description(
              'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateDevicePolicyConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
