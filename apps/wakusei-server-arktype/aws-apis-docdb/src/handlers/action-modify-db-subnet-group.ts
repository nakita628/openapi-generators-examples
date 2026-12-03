import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionModifyDBSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBSubnetGroup',
    description:
      'Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBSubnetGroupName: type('string'),
      'DBSubnetGroupDescription?': type('string'),
      SubnetIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      Action: type("'ModifyDBSubnetGroup'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBSubnetGroup',
    description:
      'Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyDBSubnetGroup'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
