import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionUpdatePartnerStatus = os
  .route({
    method: 'GET',
    path: '/#Action=UpdatePartnerStatus',
    description: 'Updates the status of a partner integration.',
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
      Status: v.picklist(['Active', 'Inactive', 'RuntimeFailure', 'ConnectionFailure']),
      StatusMessage: v.optional(
        v.pipe(v.string(), v.regex(/^[\x20-\x7E]+$/), v.maxCodePoints(262144)),
      ),
      Action: v.literal('UpdatePartnerStatus'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdatePartnerStatus = os
  .route({
    method: 'POST',
    path: '/#Action=UpdatePartnerStatus',
    description: 'Updates the status of a partner integration.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('UpdatePartnerStatus'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
