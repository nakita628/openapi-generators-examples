import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeactivateOrganizationsAccess = os
  .route({
    method: 'GET',
    path: '/#Action=DeactivateOrganizationsAccess',
    description:
      'Deactivates trusted access with Organizations. If trusted access is deactivated, the management account does not have permissions to create and manage service-managed StackSets for your organization.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeactivateOrganizationsAccess'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeactivateOrganizationsAccess = os
  .route({
    method: 'POST',
    path: '/#Action=DeactivateOrganizationsAccess',
    description:
      'Deactivates trusted access with Organizations. If trusted access is deactivated, the management account does not have permissions to create and manage service-managed StackSets for your organization.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeactivateOrganizationsAccess'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
