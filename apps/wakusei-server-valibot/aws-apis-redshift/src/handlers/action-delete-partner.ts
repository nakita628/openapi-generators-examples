import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeletePartner = os
  .route({
    method: 'GET',
    path: '/#Action=DeletePartner',
    description:
      "Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      AccountId: v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(12)),
      ClusterIdentifier: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-]+$/), v.maxCodePoints(63)),
      DatabaseName: v.pipe(
        v.string(),
        v.regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u),
        v.maxCodePoints(127),
      ),
      PartnerName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_]+$/), v.maxCodePoints(255)),
      Action: v.literal('DeletePartner'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('DeletePartner'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
