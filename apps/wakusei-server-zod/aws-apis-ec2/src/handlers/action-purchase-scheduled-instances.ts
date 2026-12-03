import { os } from '@orpc/server'
import * as z from 'zod'
import { PurchaseRequestSchema } from '../components'

export const getActionPurchaseScheduledInstances = os
  .route({
    method: 'GET',
    path: '/#Action=PurchaseScheduledInstances',
    description:
      "<note> <p>You can no longer purchase Scheduled Instances.</p> </note> <p>Purchases the Scheduled Instances with the specified schedule.</p> <p>Scheduled Instances enable you to purchase Amazon EC2 compute capacity by the hour for a one-year term. Before you can purchase a Scheduled Instance, you must call <a>DescribeScheduledInstanceAvailability</a> to check for available schedules and obtain a purchase token. After you purchase a Scheduled Instance, you must call <a>RunScheduledInstances</a> during each scheduled time period.</p> <p>After you purchase a Scheduled Instance, you can't cancel, modify, or resell your purchase.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      PurchaseRequest: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(PurchaseRequestSchema, z.any())).min(1),
      ),
      Action: z.literal('PurchaseScheduledInstances'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPurchaseScheduledInstances = os
  .route({
    method: 'POST',
    path: '/#Action=PurchaseScheduledInstances',
    description:
      "<note> <p>You can no longer purchase Scheduled Instances.</p> </note> <p>Purchases the Scheduled Instances with the specified schedule.</p> <p>Scheduled Instances enable you to purchase Amazon EC2 compute capacity by the hour for a one-year term. Before you can purchase a Scheduled Instance, you must call <a>DescribeScheduledInstanceAvailability</a> to check for available schedules and obtain a purchase token. After you purchase a Scheduled Instance, you must call <a>RunScheduledInstances</a> during each scheduled time period.</p> <p>After you purchase a Scheduled Instance, you can't cancel, modify, or resell your purchase.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('PurchaseScheduledInstances'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
