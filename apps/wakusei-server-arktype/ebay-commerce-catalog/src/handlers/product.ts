import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductSchema } from '../components'

export const getProductEpid = os
  .route({
    method: 'GET',
    path: '/product/{epid}',
    tags: ['product'],
    description:
      "This method retrieves details of the catalog product identified by the eBay product identifier (ePID) specified in the request. These details include the product's title and description, aspects and their values, associated images, applicable category IDs, and any recognized identifiers that apply to the product. <br /><br /> For a new listing, you can use the <b>search</b> method to identify candidate products on which to base the listing, then use the <b>getProduct</b> method to present the full details of those candidate products to the seller to make a a final selection.",
  })
  .input(type({ epid: type('string') }))
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
