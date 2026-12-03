import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListConnectorsResponseSchema } from '../components'

export const postListConnectors = os
  .route({
    method: 'POST',
    path: '/list-connectors',
    description:
      'Returns the list of all registered custom connectors in your Amazon Web Services account. This API lists only custom connectors registered in this account, not the Amazon Web Services authored connectors. ',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
