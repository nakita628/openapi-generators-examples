import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisableAddressTransfer = os
  .route({
    method: 'GET',
    path: '/#Action=DisableAddressTransfer',
    description:
      'Disables Elastic IP address transfer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#transfer-EIPs-intro">Transfer Elastic IP addresses</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      AllocationId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DisableAddressTransfer'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableAddressTransfer = os
  .route({
    method: 'POST',
    path: '/#Action=DisableAddressTransfer',
    description:
      'Disables Elastic IP address transfer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#transfer-EIPs-intro">Transfer Elastic IP addresses</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DisableAddressTransfer'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
