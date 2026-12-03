import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteClusterParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteClusterParameterGroup',
    description:
      '<p>Deletes a specified Amazon Redshift parameter group.</p> <note> <p>You cannot delete a parameter group if it is associated with a cluster.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      ParameterGroupName: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DeleteClusterParameterGroup'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteClusterParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteClusterParameterGroup',
    description:
      '<p>Deletes a specified Amazon Redshift parameter group.</p> <note> <p>You cannot delete a parameter group if it is associated with a cluster.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteClusterParameterGroup'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
