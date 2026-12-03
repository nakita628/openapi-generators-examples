import { os } from '@orpc/server'
import * as v from 'valibot'
import { DedicatedHostIdSchema } from '../components'

export const getActionGetHostReservationPurchasePreview = os
  .route({
    method: 'GET',
    path: '/#Action=GetHostReservationPurchasePreview',
    description:
      '<p>Preview a reservation purchase with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation.</p> <p>This is a preview of the <a>PurchaseHostReservation</a> action and does not result in the offering being purchased.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      HostIdSet: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([DedicatedHostIdSchema, v.any()])),
      ),
      OfferingId: v.string(),
      Action: v.literal('GetHostReservationPurchasePreview'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetHostReservationPurchasePreview = os
  .route({
    method: 'POST',
    path: '/#Action=GetHostReservationPurchasePreview',
    description:
      '<p>Preview a reservation purchase with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation.</p> <p>This is a preview of the <a>PurchaseHostReservation</a> action and does not result in the offering being purchased.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('GetHostReservationPurchasePreview'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
