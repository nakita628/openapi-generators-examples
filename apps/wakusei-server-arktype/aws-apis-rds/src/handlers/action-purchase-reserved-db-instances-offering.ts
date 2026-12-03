import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

export const getActionPurchaseReservedDBInstancesOffering = os
  .route({
    method: 'GET',
    path: '/#Action=PurchaseReservedDBInstancesOffering',
    description: 'Purchases a reserved DB instance offering.',
    successDescription: 'Success',
  })
  .input(
    type({
      ReservedDBInstancesOfferingId: type('string'),
      'ReservedDBInstanceId?': type('string'),
      'DBInstanceCount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Tags?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        )
        .describe(
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
        ),
      Action: type("'PurchaseReservedDBInstancesOffering'"),
      Version: type("'2014-10-31'"),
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
    type({ Action: type("'PurchaseReservedDBInstancesOffering'"), Version: type("'2014-10-31'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
