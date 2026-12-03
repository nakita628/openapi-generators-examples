import { os } from '@orpc/server'
import { SellingPrivilegesSchema } from '../components'

export const getPrivilege = os
  .route({
    method: 'GET',
    path: '/privilege',
    tags: ['privilege'],
    description:
      "This method retrieves the seller's current set of privileges, including whether or not the seller's eBay registration has been completed, as well as the details of their site-wide <b>sellingLimt</b> (the amount and quantity they can sell on a given day).",
    successDescription: 'Success',
  })
  .output(SellingPrivilegesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
