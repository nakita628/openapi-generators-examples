import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeAdjustmentTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAdjustmentTypes',
    description:
      '<p>Describes the available adjustment types for step scaling and simple scaling policies.</p> <p>The following adjustment types are supported:</p> <ul> <li> <p> <code>ChangeInCapacity</code> </p> </li> <li> <p> <code>ExactCapacity</code> </p> </li> <li> <p> <code>PercentChangeInCapacity</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DescribeAdjustmentTypes'), Version: v.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAdjustmentTypes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAdjustmentTypes',
    description:
      '<p>Describes the available adjustment types for step scaling and simple scaling policies.</p> <p>The following adjustment types are supported:</p> <ul> <li> <p> <code>ChangeInCapacity</code> </p> </li> <li> <p> <code>ExactCapacity</code> </p> </li> <li> <p> <code>PercentChangeInCapacity</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DescribeAdjustmentTypes'), Version: v.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
