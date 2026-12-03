import { os } from '@orpc/server'
import {
  PutInboundDmarcSettingsRequestSchema,
  PutInboundDmarcSettingsResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServicePutInboundDmarcSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.PutInboundDmarcSettings',
    description: 'Enables or disables a DMARC policy for a given organization.',
    successDescription: 'Success',
  })
  .input(PutInboundDmarcSettingsRequestSchema)
  .output(PutInboundDmarcSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
