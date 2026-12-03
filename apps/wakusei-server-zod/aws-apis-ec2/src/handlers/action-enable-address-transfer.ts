import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionEnableAddressTransfer = os
  .route({
    method: 'GET',
    path: '/#Action=EnableAddressTransfer',
    description:
      'Enables Elastic IP address transfer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#transfer-EIPs-intro">Transfer Elastic IP addresses</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AllocationId: z.string(),
      TransferAccountId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('EnableAddressTransfer'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableAddressTransfer = os
  .route({
    method: 'POST',
    path: '/#Action=EnableAddressTransfer',
    description:
      'Enables Elastic IP address transfer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#transfer-EIPs-intro">Transfer Elastic IP addresses</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('EnableAddressTransfer'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
