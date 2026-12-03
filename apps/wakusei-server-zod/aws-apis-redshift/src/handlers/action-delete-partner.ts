import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeletePartner = os
  .route({
    method: 'GET',
    path: '/#Action=DeletePartner',
    description:
      "Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website.",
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
      Action: z.literal('DeletePartner'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeletePartner = os
  .route({
    method: 'POST',
    path: '/#Action=DeletePartner',
    description:
      "Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website.",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeletePartner'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
