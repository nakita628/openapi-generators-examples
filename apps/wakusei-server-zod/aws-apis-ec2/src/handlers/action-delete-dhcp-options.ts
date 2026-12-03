import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteDhcpOptions = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDhcpOptions',
    description:
      'Deletes the specified set of DHCP options. You must disassociate the set of DHCP options before you can delete it. You can disassociate the set of DHCP options by associating either a new set of options or the default set of options with the VPC.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DhcpOptionsId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteDhcpOptions'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('DeleteDhcpOptions'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
