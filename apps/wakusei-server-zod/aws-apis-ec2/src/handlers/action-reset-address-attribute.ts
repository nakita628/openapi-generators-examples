import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionResetAddressAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ResetAddressAttribute',
    description:
      'Resets the attribute of the specified IP address. For requirements, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#Using_Elastic_Addressing_Reverse_DNS">Using reverse DNS for email applications</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AllocationId: z.string(),
      Attribute: z.literal('domain-name'),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ResetAddressAttribute'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('ResetAddressAttribute'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
