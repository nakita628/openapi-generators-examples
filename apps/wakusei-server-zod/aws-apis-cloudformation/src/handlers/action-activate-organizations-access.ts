import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionActivateOrganizationsAccess = os
  .route({
    method: 'GET',
    path: '/#Action=ActivateOrganizationsAccess',
    description:
      'Activate trusted access with Organizations. With trusted access between StackSets and Organizations activated, the management account has permissions to create and manage StackSets for your organization.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ActivateOrganizationsAccess'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionActivateOrganizationsAccess = os
  .route({
    method: 'POST',
    path: '/#Action=ActivateOrganizationsAccess',
    description:
      'Activate trusted access with Organizations. With trusted access between StackSets and Organizations activated, the management account has permissions to create and manage StackSets for your organization.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ActivateOrganizationsAccess'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
