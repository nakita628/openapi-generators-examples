import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteDBProxy = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBProxy',
    description: 'Deletes an existing DB proxy.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBProxyName: v.string(),
      Action: v.literal('DeleteDBProxy'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBProxy = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBProxy',
    description: 'Deletes an existing DB proxy.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteDBProxy'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
