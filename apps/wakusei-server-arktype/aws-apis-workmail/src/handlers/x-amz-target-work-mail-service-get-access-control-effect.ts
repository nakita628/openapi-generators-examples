import { os } from '@orpc/server'
import {
  GetAccessControlEffectRequestSchema,
  GetAccessControlEffectResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceGetAccessControlEffect = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.GetAccessControlEffect',
    description:
      "Gets the effects of an organization's access control rules as they apply to a specified IPv4 address, access protocol action, and user ID or impersonation role ID. You must provide either the user ID or impersonation role ID. Impersonation role ID can only be used with Action EWS.",
    successDescription: 'Success',
  })
  .input(GetAccessControlEffectRequestSchema)
  .output(GetAccessControlEffectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
