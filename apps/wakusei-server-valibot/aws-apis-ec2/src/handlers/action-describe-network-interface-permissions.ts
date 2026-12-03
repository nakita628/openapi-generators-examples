import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, NetworkInterfacePermissionIdSchema } from '../components'

export const getActionDescribeNetworkInterfacePermissions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInterfacePermissions',
    description: 'Describes the permissions for your network interfaces. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NetworkInterfacePermissionId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(NetworkInterfacePermissionIdSchema),
        ),
      ),
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      NextToken: v.optional(v.string()),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 5, maximum: 255 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(255),
        ),
      ),
      Action: v.literal('DescribeNetworkInterfacePermissions'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNetworkInterfacePermissions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNetworkInterfacePermissions',
    description: 'Describes the permissions for your network interfaces. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeNetworkInterfacePermissions'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
