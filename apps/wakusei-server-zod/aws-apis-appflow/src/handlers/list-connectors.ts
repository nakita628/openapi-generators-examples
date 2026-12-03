import { os } from '@orpc/server'
import * as z from 'zod'
import { ListConnectorsResponseSchema } from '../components'

export const postListConnectors = os
  .route({
    method: 'POST',
    path: '/list-connectors',
    description:
      'Returns the list of all registered custom connectors in your Amazon Web Services account. This API lists only custom connectors registered in this account, not the Amazon Web Services authored connectors. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
