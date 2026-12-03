import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteDhcpOptions = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDhcpOptions',
    description:
      'Deletes the specified set of DHCP options. You must disassociate the set of DHCP options before you can delete it. You can disassociate the set of DHCP options by associating either a new set of options or the default set of options with the VPC.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DhcpOptionsId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteDhcpOptions'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('DeleteDhcpOptions'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
