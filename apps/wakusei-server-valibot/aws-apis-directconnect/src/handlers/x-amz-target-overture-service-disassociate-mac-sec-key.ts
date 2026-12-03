import { os } from '@orpc/server'
import {
  DisassociateMacSecKeyRequestSchema,
  DisassociateMacSecKeyResponseSchema,
} from '../components'

export const postXAmzTargetOvertureServiceDisassociateMacSecKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DisassociateMacSecKey',
    description:
      'Removes the association between a MAC Security (MACsec) security key and an Direct Connect dedicated connection.',
    successDescription: 'Success',
  })
  .input(DisassociateMacSecKeyRequestSchema)
  .output(DisassociateMacSecKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
