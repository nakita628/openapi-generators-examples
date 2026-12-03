import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteDBSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBSubnetGroup',
    description:
      '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBSubnetGroupName: v.string(),
      Action: v.literal('DeleteDBSubnetGroup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBSubnetGroup',
    description:
      '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteDBSubnetGroup'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
