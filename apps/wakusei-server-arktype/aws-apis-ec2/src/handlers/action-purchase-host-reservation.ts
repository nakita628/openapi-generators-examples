import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'ClientToken?': type('string'),
      'CurrencyCode?': type("'USD'"),
      HostIdSet: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(DedicatedHostIdSchema).and('unknown')).array(),
      ),
      'LimitPrice?': type('string'),
      OfferingId: type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      Action: type("'PurchaseHostReservation'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'PurchaseHostReservation'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
