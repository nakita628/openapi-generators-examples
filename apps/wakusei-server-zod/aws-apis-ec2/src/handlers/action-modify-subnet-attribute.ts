import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      AssignIpv6AddressOnCreation: z
        .object({
          Value: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Describes a value for a resource attribute that is a Boolean value.',
        })
        .exactOptional(),
      MapPublicIpOnLaunch: z
        .object({
          Value: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Describes a value for a resource attribute that is a Boolean value.',
        })
        .exactOptional(),
      SubnetId: z.string(),
      MapCustomerOwnedIpOnLaunch: z
        .object({
          Value: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Describes a value for a resource attribute that is a Boolean value.',
        })
        .exactOptional(),
      CustomerOwnedIpv4Pool: z.string().exactOptional(),
      EnableDns64: z
        .object({
          Value: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Describes a value for a resource attribute that is a Boolean value.',
        })
        .exactOptional(),
      PrivateDnsHostnameTypeOnLaunch: z.enum(['ip-name', 'resource-name']).exactOptional(),
      EnableResourceNameDnsARecordOnLaunch: z
        .object({
          Value: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Describes a value for a resource attribute that is a Boolean value.',
        })
        .exactOptional(),
      EnableResourceNameDnsAAAARecordOnLaunch: z
        .object({
          Value: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Describes a value for a resource attribute that is a Boolean value.',
        })
        .exactOptional(),
      EnableLniAtDeviceIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      DisableLniAtDeviceIndex: z
        .object({
          Value: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Describes a value for a resource attribute that is a Boolean value.',
        })
        .exactOptional(),
      Action: z.literal('ModifySubnetAttribute'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('ModifySubnetAttribute'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
