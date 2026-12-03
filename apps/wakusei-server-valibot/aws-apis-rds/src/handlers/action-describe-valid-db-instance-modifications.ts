import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeValidDBInstanceModifications = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeValidDBInstanceModifications',
    description:
      "<p>You can call <code>DescribeValidDBInstanceModifications</code> to learn what modifications you can make to your DB instance. You can use this information when you call <code>ModifyDBInstance</code>.</p> <p>This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBInstanceIdentifier: v.string(),
      Action: v.literal('DescribeValidDBInstanceModifications'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeValidDBInstanceModifications = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeValidDBInstanceModifications',
    description:
      "<p>You can call <code>DescribeValidDBInstanceModifications</code> to learn what modifications you can make to your DB instance. You can use this information when you call <code>ModifyDBInstance</code>.</p> <p>This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DescribeValidDBInstanceModifications'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
