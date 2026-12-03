import { os } from '@orpc/server'
import {
  ExternalUsersSubmitDeleteJobRequestSchema,
  ExternalUsersSubmitDeleteJobResponseSchema,
} from '../components'

export const postExternalUsersSubmitDeleteJob = os
  .route({
    method: 'POST',
    path: '/external_users/submit_delete_job',
    tags: ['External Users'],
    summary: 'Submit job to delete external users',
    description:
      'Delete external users from current user enterprise. This will remove each\nexternal user from all invited collaborations within the current enterprise.',
    successStatus: 207,
    successDescription:
      'Multi-status response containing the result for each external user deletion request.',
  })
  .input(ExternalUsersSubmitDeleteJobRequestSchema)
  .output(ExternalUsersSubmitDeleteJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
