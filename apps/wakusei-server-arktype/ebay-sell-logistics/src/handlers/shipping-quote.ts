import { os } from '@orpc/server'
import { type } from 'arktype'
import { ShippingQuoteRequestSchema, ShippingQuoteSchema } from '../components'

export const postShippingQuote = os
  .route({
    method: 'POST',
    path: '/shipping_quote',
    tags: ['shipping_quote'],
    description:
      'The <b>createShippingQuote</b> method returns a <i>shipping quote </i> that contains a list of live "rates."  <br><br>Each rate represents an offer made by a shipping carrier for a specific service and each offer has a live quote for the base service cost. Rates have a time window in which they are "live," and rates expire when their purchase window ends. If offered by the carrier, rates can include shipping options (and their associated prices), and users can add any offered shipping option to the base service should they desire.  Also, depending on the services required, rates can also include pickup and delivery windows.  <br><br>Each rate is for a single package and is based on the following information: <ul><li>The shipping origin</li> <li>The shipping destination</li> <li>The package size (weight and dimensions)</li></ul>  Rates are identified by a unique eBay-assigned <b>rateId</b> and rates are based on price points, pickup and delivery time frames, and other user requirements. Because each rate offered must be compliant with the eBay shipping program, all rates reflect eBay-negotiated prices.  <br><br>The various rates returned in a shipping quote offer the user a choice from which they can choose a shipping service that best fits their needs. Select the rate for your shipment and using the associated <b>rateId</b>, call <b>createFromShippingQuote</b> to create a shipment and generate a shipping label that you can use to ship the package.',
    successStatus: 201,
  })
  .input(ShippingQuoteRequestSchema)
  .output(ShippingQuoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShippingQuoteShippingQuoteId = os
  .route({
    method: 'GET',
    path: '/shipping_quote/{shippingQuoteId}',
    tags: ['shipping_quote'],
    description:
      'This method retrieves the complete details of the shipping quote associated with the specified <b>shippingQuoteId</b> value.  <br><br>A "shipping quote" pertains to a single specific package and contains a set of shipping "rates" that quote the cost to ship the package by different shipping carriers and services. The quotes are based on the package\'s origin, destination, and size.  <br><br>Call <b>createShippingQuote</b> to create a <b>shippingQuoteId</b>.',
    successDescription: 'Success',
  })
  .input(type({ shippingQuoteId: type('string') }))
  .output(ShippingQuoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
