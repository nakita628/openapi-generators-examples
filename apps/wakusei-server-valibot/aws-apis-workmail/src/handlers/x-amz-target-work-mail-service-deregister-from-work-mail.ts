import { os } from '@orpc/server'
import {
  DeregisterFromWorkMailRequestSchema,
  DeregisterFromWorkMailResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDeregisterFromWorkMail = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeregisterFromWorkMail',
    description:
      'Mark a user, group, or resource as no longer used in WorkMail. This action disassociates the mailbox and schedules it for clean-up. WorkMail keeps mailboxes for 30 days before they are permanently removed. The functionality in the console is <i>Disable</i>.',
    successDescription: 'Success',
  })
  .input(DeregisterFromWorkMailRequestSchema)
  .output(DeregisterFromWorkMailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
