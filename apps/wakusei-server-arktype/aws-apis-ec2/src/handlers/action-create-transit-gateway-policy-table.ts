import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

export const getActionCreateTransitGatewayPolicyTable = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayPolicyTable',
    description: 'Creates a transit gateway policy table.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayId: type('string'),
      'TagSpecifications?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateTransitGatewayPolicyTable'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayPolicyTable = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayPolicyTable',
    description: 'Creates a transit gateway policy table.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateTransitGatewayPolicyTable'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
