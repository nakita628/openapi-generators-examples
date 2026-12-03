import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteDBSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBSubnetGroup',
    description:
      '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      DBSubnetGroupName: type('string'),
      Action: type("'DeleteDBSubnetGroup'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'DeleteDBSubnetGroup'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
