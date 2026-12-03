import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeValidDBInstanceModifications = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeValidDBInstanceModifications',
    description:
      'You can call <a>DescribeValidDBInstanceModifications</a> to learn what modifications you can make to your DB instance. You can use this information when you call <a>ModifyDBInstance</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBInstanceIdentifier: z.string(),
      Action: z.literal('DescribeValidDBInstanceModifications'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeValidDBInstanceModifications = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeValidDBInstanceModifications',
    description:
      'You can call <a>DescribeValidDBInstanceModifications</a> to learn what modifications you can make to your DB instance. You can use this information when you call <a>ModifyDBInstance</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeValidDBInstanceModifications'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
