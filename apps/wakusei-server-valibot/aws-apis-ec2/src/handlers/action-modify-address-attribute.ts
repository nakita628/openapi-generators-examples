import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyAddressAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyAddressAttribute',
    description:
      'Modifies an attribute of the specified Elastic IP address. For requirements, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#Using_Elastic_Addressing_Reverse_DNS">Using reverse DNS for email applications</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AllocationId: v.string(),
      DomainName: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyAddressAttribute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyAddressAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyAddressAttribute',
    description:
      'Modifies an attribute of the specified Elastic IP address. For requirements, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#Using_Elastic_Addressing_Reverse_DNS">Using reverse DNS for email applications</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('ModifyAddressAttribute'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
