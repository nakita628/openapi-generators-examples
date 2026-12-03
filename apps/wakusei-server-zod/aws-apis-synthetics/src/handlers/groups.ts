import { os } from '@orpc/server'
import * as z from 'zod'
import { ListGroupsResponseSchema } from '../components'

export const postGroups = os
  .route({
    method: 'POST',
    path: '/groups',
    description:
      'Returns a list of all groups in the account, displaying their names, unique IDs, and ARNs. The groups from all Regions are returned.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
