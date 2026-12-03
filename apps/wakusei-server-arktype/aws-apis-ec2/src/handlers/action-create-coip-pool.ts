import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

export const getActionCreateCoipPool = os
  .route({
    method: 'GET',
    path: '/#Action=CreateCoipPool',
    description: ' Creates a pool of customer-owned IP (CoIP) addresses. ',
    successDescription: 'Success',
  })
  .input(
    type({
      LocalGatewayRouteTableId: type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateCoipPool'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateCoipPool = os
  .route({
    method: 'POST',
    path: '/#Action=CreateCoipPool',
    description: ' Creates a pool of customer-owned IP (CoIP) addresses. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateCoipPool'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
