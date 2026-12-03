import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCheckoutChangeToAnonymousUserOrderFormId = os
  .route({
    method: 'GET',
    path: '/checkout/changeToAnonymousUser/{orderFormId}',
    tags: ['Shopping cart'],
    summary: 'Remove all personal data',
    description:
      'This call removes all user information, making a cart anonymous while leaving the items.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure that represents a shopping cart and contains all information about it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\nThis call works by creating a new orderForm, setting a new cookie, and returning a redirect 302 to the cart URL (`/checkout/#/orderform`).',
  })
  .input(v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
