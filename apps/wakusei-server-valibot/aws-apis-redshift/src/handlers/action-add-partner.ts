import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAddPartner = os
  .route({
    method: 'GET',
    path: '/#Action=AddPartner',
    description:
      'Adds a partner integration to a cluster. This operation authorizes a partner to push status updates for the specified database. To complete the integration, you also set up the integration on the partner website.',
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
      Action: v.literal('AddPartner'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('AddPartner'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
