import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteDhcpOptions = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDhcpOptions',
    description:
      'Deletes the specified set of DHCP options. You must disassociate the set of DHCP options before you can delete it. You can disassociate the set of DHCP options by associating either a new set of options or the default set of options with the VPC.',
    successDescription: 'Success',
  })
  .input(
    type({
      DhcpOptionsId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteDhcpOptions'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDhcpOptions = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDhcpOptions',
    description:
      'Deletes the specified set of DHCP options. You must disassociate the set of DHCP options before you can delete it. You can disassociate the set of DHCP options by associating either a new set of options or the default set of options with the VPC.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteDhcpOptions'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
