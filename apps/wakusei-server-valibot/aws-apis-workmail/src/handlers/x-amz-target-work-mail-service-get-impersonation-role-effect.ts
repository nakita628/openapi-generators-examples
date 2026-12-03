import { os } from '@orpc/server'
import {
  GetImpersonationRoleEffectRequestSchema,
  GetImpersonationRoleEffectResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceGetImpersonationRoleEffect = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect',
    description: 'Tests whether the given impersonation role can impersonate a target user.',
    successDescription: 'Success',
  })
  .input(GetImpersonationRoleEffectRequestSchema)
  .output(GetImpersonationRoleEffectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
