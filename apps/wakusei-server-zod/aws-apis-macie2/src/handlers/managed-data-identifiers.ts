import { os } from '@orpc/server'
import * as z from 'zod'
import { ListManagedDataIdentifiersResponseSchema } from '../components'

export const postManagedDataIdentifiersList = os
  .route({
    method: 'POST',
    path: '/managed-data-identifiers/list',
    description:
      'Retrieves information about all the managed data identifiers that Amazon Macie currently provides.',
    successDescription: 'Success',
  })
  .input(z.object({ nextToken: z.string().exactOptional() }))
  .output(ListManagedDataIdentifiersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
