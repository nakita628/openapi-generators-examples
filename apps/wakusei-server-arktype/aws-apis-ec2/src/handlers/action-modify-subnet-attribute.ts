import { os } from '@orpc/server'
import { type } from 'arktype'
import { BooleanSchema } from '../components'

export const getActionModifySubnetAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifySubnetAttribute',
    description:
      '<p>Modifies a subnet attribute. You can only modify one attribute at a time.</p> <p>Use this action to modify subnets on Amazon Web Services Outposts.</p> <ul> <li> <p>To modify a subnet on an Outpost rack, set both <code>MapCustomerOwnedIpOnLaunch</code> and <code>CustomerOwnedIpv4Pool</code>. These two parameters act as a single attribute.</p> </li> <li> <p>To modify a subnet on an Outpost server, set either <code>EnableLniAtDeviceIndex</code> or <code>DisableLniAtDeviceIndex</code>.</p> </li> </ul> <p>For more information about Amazon Web Services Outposts, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/outposts/latest/userguide/how-servers-work.html">Outpost servers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/outposts/latest/userguide/how-racks-work.html">Outpost racks</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    type({
      'AssignIpv6AddressOnCreation?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      'MapPublicIpOnLaunch?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      SubnetId: type('string'),
      'MapCustomerOwnedIpOnLaunch?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      'CustomerOwnedIpv4Pool?': type('string'),
      'EnableDns64?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      'PrivateDnsHostnameTypeOnLaunch?': type("'ip-name' | 'resource-name'"),
      'EnableResourceNameDnsARecordOnLaunch?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      'EnableResourceNameDnsAAAARecordOnLaunch?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      'EnableLniAtDeviceIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DisableLniAtDeviceIndex?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      Action: type("'ModifySubnetAttribute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifySubnetAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ModifySubnetAttribute',
    description:
      '<p>Modifies a subnet attribute. You can only modify one attribute at a time.</p> <p>Use this action to modify subnets on Amazon Web Services Outposts.</p> <ul> <li> <p>To modify a subnet on an Outpost rack, set both <code>MapCustomerOwnedIpOnLaunch</code> and <code>CustomerOwnedIpv4Pool</code>. These two parameters act as a single attribute.</p> </li> <li> <p>To modify a subnet on an Outpost server, set either <code>EnableLniAtDeviceIndex</code> or <code>DisableLniAtDeviceIndex</code>.</p> </li> </ul> <p>For more information about Amazon Web Services Outposts, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/outposts/latest/userguide/how-servers-work.html">Outpost servers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/outposts/latest/userguide/how-racks-work.html">Outpost racks</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifySubnetAttribute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
