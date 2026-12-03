import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.array(FileNeedsVendorSchema))
  .output(VendorInvitationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
