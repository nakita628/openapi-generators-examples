import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

export const getActionCreateVerifiedAccessInstance = os
  .route({
    method: 'GET',
    path: '/#Action=CreateVerifiedAccessInstance',
    description:
      'An Amazon Web Services Verified Access instance is a regional entity that evaluates application requests and grants access only when your security requirements are met.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Description?': type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateVerifiedAccessInstance'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateVerifiedAccessInstance = os
  .route({
    method: 'POST',
    path: '/#Action=CreateVerifiedAccessInstance',
    description:
      'An Amazon Web Services Verified Access instance is a regional entity that evaluates application requests and grants access only when your security requirements are met.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateVerifiedAccessInstance'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
