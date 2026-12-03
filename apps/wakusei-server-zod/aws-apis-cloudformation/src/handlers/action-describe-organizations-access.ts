import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeOrganizationsAccess = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeOrganizationsAccess',
    description:
      "Retrieves information about the account's <code>OrganizationAccess</code> status. This API can be called either by the management account or the delegated administrator by using the <code>CallAs</code> parameter. This API can also be called without the <code>CallAs</code> parameter by the management account.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
      Action: z.literal('DescribeOrganizationsAccess'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeOrganizationsAccess = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeOrganizationsAccess',
    description:
      "Retrieves information about the account's <code>OrganizationAccess</code> status. This API can be called either by the management account or the delegated administrator by using the <code>CallAs</code> parameter. This API can also be called without the <code>CallAs</code> parameter by the management account.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeOrganizationsAccess'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
