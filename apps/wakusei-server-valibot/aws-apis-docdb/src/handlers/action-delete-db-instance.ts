import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBInstance',
    description: 'Deletes a previously provisioned instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBInstanceIdentifier: v.string(),
      Action: v.literal('DeleteDBInstance'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBInstance = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBInstance',
    description: 'Deletes a previously provisioned instance.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteDBInstance'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
