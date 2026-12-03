import { os } from '@orpc/server'
import { type } from 'arktype'
import { BooleanSchema } from '../components'

export const getActionModifyVpcAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpcAttribute',
    description: 'Modifies the specified attribute of the specified VPC.',
    successDescription: 'Success',
  })
  .input(
    type({
      'EnableDnsHostnames?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      'EnableDnsSupport?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      VpcId: type('string'),
      'EnableNetworkAddressUsageMetrics?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      Action: type("'ModifyVpcAttribute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVpcAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVpcAttribute',
    description: 'Modifies the specified attribute of the specified VPC.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyVpcAttribute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
