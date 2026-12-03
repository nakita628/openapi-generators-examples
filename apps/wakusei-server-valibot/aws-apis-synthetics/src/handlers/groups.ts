import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListGroupsResponseSchema } from '../components'

export const postGroups = os
  .route({
    method: 'POST',
    path: '/groups',
    description:
      'Returns a list of all groups in the account, displaying their names, unique IDs, and ARNs. The groups from all Regions are returned.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
