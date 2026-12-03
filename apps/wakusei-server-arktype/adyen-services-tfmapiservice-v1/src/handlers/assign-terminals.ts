import { os } from '@orpc/server'
import { AssignTerminalsRequestSchema, AssignTerminalsResponseSchema } from '../components'

export const postAssignTerminals = os
  .route({
    method: 'POST',
    path: '/assignTerminals',
    tags: ['General'],
    summary: 'Assign terminals',
    description:
      'Assigns one or more payment terminals to a merchant account or a store. You can also use this endpoint to reassign terminals between merchant accounts or stores, and to unassign a terminal and return it to company inventory.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(AssignTerminalsRequestSchema)
  .output(AssignTerminalsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
