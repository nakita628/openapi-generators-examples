import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      HostIdSet: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(DedicatedHostIdSchema).and('unknown')).array(),
      ),
      OfferingId: type('string'),
      Action: type("'GetHostReservationPurchasePreview'"),
      Version: type("'2016-11-15'"),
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
    type({ Action: type("'GetHostReservationPurchasePreview'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
