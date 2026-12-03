import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeOrganizationsAccess = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeOrganizationsAccess',
    description:
      "Retrieves information about the account's <code>OrganizationAccess</code> status. This API can be called either by the management account or the delegated administrator by using the <code>CallAs</code> parameter. This API can also be called without the <code>CallAs</code> parameter by the management account.",
    successDescription: 'Success',
  })
  .input(
    type({
      'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
      Action: type("'DescribeOrganizationsAccess'"),
      Version: type("'2010-05-15'"),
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
  .input(type({ Action: type("'DescribeOrganizationsAccess'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
