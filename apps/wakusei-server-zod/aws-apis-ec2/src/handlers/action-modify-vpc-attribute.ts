import { os } from '@orpc/server'
import * as z from 'zod'
import { BooleanSchema } from '../components'

export const getActionModifyVpcAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpcAttribute',
    description: 'Modifies the specified attribute of the specified VPC.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnableDnsHostnames: z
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
      EnableDnsSupport: z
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
      VpcId: z.string(),
      EnableNetworkAddressUsageMetrics: z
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
      Action: z.literal('ModifyVpcAttribute'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('ModifyVpcAttribute'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
