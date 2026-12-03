import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionModifyDBClusterEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBClusterEndpoint',
    description:
      '<p>Modifies the properties of an endpoint in an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      DBClusterEndpointIdentifier: type('string'),
      'EndpointType?': type('string'),
      'StaticMembers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'ExcludedMembers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      Action: type("'ModifyDBClusterEndpoint'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBClusterEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBClusterEndpoint',
    description:
      '<p>Modifies the properties of an endpoint in an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyDBClusterEndpoint'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
