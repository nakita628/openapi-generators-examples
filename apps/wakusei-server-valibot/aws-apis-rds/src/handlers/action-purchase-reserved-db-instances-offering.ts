import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

export const getActionPurchaseReservedDBInstancesOffering = os
  .route({
    method: 'GET',
    path: '/#Action=PurchaseReservedDBInstancesOffering',
    description: 'Purchases a reserved DB instance offering.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ReservedDBInstancesOfferingId: v.string(),
      ReservedDBInstanceId: v.optional(v.string()),
      DBInstanceCount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
          v.description(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        ),
      ),
      Action: v.literal('PurchaseReservedDBInstancesOffering'),
      Version: v.literal('2014-10-31'),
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
    v.object({
      Action: v.literal('PurchaseReservedDBInstancesOffering'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
