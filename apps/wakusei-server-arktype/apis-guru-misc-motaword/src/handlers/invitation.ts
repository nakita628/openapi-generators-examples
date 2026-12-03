import { os } from '@orpc/server'
import { type } from 'arktype'
import { FileNeedsVendorSchema, VendorInvitationListSchema } from '../components'

export const postInvitationVendors = os
  .route({
    method: 'POST',
    path: '/invitation/vendors',
    tags: ['Invitation'],
    summary: 'Get vendor list for compiled invitation needs',
    description: 'Get vendor list for compiled invitation needs',
    successDescription: 'Invitation need grouped by vendor',
  })
  .input(type(FileNeedsVendorSchema).array())
  .output(VendorInvitationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
