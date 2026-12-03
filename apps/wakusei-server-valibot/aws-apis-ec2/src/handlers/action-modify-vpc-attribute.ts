import { os } from '@orpc/server'
import * as v from 'valibot'
import { BooleanSchema } from '../components'

export const getActionModifyVpcAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpcAttribute',
    description: 'Modifies the specified attribute of the specified VPC.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EnableDnsHostnames: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a Boolean value.'),
        ),
      ),
      EnableDnsSupport: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a Boolean value.'),
        ),
      ),
      VpcId: v.string(),
      EnableNetworkAddressUsageMetrics: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a Boolean value.'),
        ),
      ),
      Action: v.literal('ModifyVpcAttribute'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('ModifyVpcAttribute'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
