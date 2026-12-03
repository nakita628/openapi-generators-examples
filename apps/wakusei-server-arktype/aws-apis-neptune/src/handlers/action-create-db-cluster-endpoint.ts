import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema } from '../components'

export const getActionCreateDBClusterEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBClusterEndpoint',
    description:
      'Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBClusterIdentifier: type('string'),
      DBClusterEndpointIdentifier: type('string'),
      EndpointType: type('string'),
      'StaticMembers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'ExcludedMembers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: type("'CreateDBClusterEndpoint'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateDBClusterEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=CreateDBClusterEndpoint',
    description:
      'Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateDBClusterEndpoint'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
