import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCancelReservedInstancesListing = os
  .route({
    method: 'GET',
    path: '/#Action=CancelReservedInstancesListing',
    description:
      '<p>Cancels the specified Reserved Instance listing in the Reserved Instance Marketplace.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      ReservedInstancesListingId: type('string'),
      Action: type("'CancelReservedInstancesListing'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelReservedInstancesListing = os
  .route({
    method: 'POST',
    path: '/#Action=CancelReservedInstancesListing',
    description:
      '<p>Cancels the specified Reserved Instance listing in the Reserved Instance Marketplace.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CancelReservedInstancesListing'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
