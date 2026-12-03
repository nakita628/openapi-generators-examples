import { os } from '@orpc/server'
import * as v from 'valibot'
import { DedicatedHostIdSchema, TagSpecificationSchema } from '../components'

export const getActionPurchaseHostReservation = os
  .route({
    method: 'GET',
    path: '/#Action=PurchaseHostReservation',
    description:
      'Purchase a reservation with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation. This action results in the specified reservation being purchased and charged to your account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClientToken: v.optional(v.string()),
      CurrencyCode: v.optional(v.literal('USD')),
      HostIdSet: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([DedicatedHostIdSchema, v.any()])),
      ),
      LimitPrice: v.optional(v.string()),
      OfferingId: v.string(),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      Action: v.literal('PurchaseHostReservation'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPurchaseHostReservation = os
  .route({
    method: 'POST',
    path: '/#Action=PurchaseHostReservation',
    description:
      'Purchase a reservation with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation. This action results in the specified reservation being purchased and charged to your account.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('PurchaseHostReservation'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
