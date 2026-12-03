import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ClientToken: z.string().exactOptional(),
      CurrencyCode: z.literal('USD').exactOptional(),
      HostIdSet: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(DedicatedHostIdSchema, z.any())),
      ),
      LimitPrice: z.string().exactOptional(),
      OfferingId: z.string(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('PurchaseHostReservation'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('PurchaseHostReservation'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
