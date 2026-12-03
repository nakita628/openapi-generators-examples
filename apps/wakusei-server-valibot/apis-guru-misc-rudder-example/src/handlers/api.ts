import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      action: v.pipe(v.literal('listChangeRequests'), v.description('The id of the action')),
      data: v.object({ rules: v.array(ChangeRequestSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
