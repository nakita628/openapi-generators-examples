import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionPurchaseReservedDBInstancesOffering = os
  .route({
    method: 'GET',
    path: '/#Action=PurchaseReservedDBInstancesOffering',
    description: 'Purchases a reserved DB instance offering.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReservedDBInstancesOfferingId: z.string(),
      ReservedDBInstanceId: z.string().exactOptional(),
      DBInstanceCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .meta({
          description:
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
        })
        .exactOptional(),
      Action: z.literal('PurchaseReservedDBInstancesOffering'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPurchaseReservedDBInstancesOffering = os
  .route({
    method: 'POST',
    path: '/#Action=PurchaseReservedDBInstancesOffering',
    description: 'Purchases a reserved DB instance offering.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('PurchaseReservedDBInstancesOffering'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
