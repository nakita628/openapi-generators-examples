import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAddPartner = os
  .route({
    method: 'GET',
    path: '/#Action=AddPartner',
    description:
      'Adds a partner integration to a cluster. This operation authorizes a partner to push status updates for the specified database. To complete the integration, you also set up the integration on the partner website.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AccountId: z
        .string()
        .regex(/^[0-9]+$/)
        .length(12),
      ClusterIdentifier: z
        .string()
        .regex(/^[a-zA-Z0-9\-]+$/)
        .max(63),
      DatabaseName: z
        .string()
        .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
        .max(127),
      PartnerName: z
        .string()
        .regex(/^[a-zA-Z0-9\-_]+$/)
        .max(255),
      Action: z.literal('AddPartner'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAddPartner = os
  .route({
    method: 'POST',
    path: '/#Action=AddPartner',
    description:
      'Adds a partner integration to a cluster. This operation authorizes a partner to push status updates for the specified database. To complete the integration, you also set up the integration on the partner website.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('AddPartner'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
