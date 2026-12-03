import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionResetAddressAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ResetAddressAttribute',
    description:
      'Resets the attribute of the specified IP address. For requirements, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#Using_Elastic_Addressing_Reverse_DNS">Using reverse DNS for email applications</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AllocationId: v.string(),
      Attribute: v.literal('domain-name'),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ResetAddressAttribute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetAddressAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ResetAddressAttribute',
    description:
      'Resets the attribute of the specified IP address. For requirements, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#Using_Elastic_Addressing_Reverse_DNS">Using reverse DNS for email applications</a>.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ResetAddressAttribute'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
