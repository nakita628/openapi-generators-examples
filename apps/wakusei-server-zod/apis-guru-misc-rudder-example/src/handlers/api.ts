import { os } from '@orpc/server'
import * as z from 'zod'
import { ChangeRequestSchema } from '../components'

export const getApiChangeRequests = os
  .route({
    method: 'GET',
    path: '/api/changeRequests',
    tags: ['🧩 Change requests'],
    summary: 'List all change requests',
    description: 'List all change requests',
    successDescription: 'Change requests information',
  })
  .output(
    z.object({
      action: z.literal('listChangeRequests').meta({ description: 'The id of the action' }),
      data: z.object({ rules: z.array(ChangeRequestSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
