import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema } from '../components'

export const getActionCreateDBSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBSubnetGroup',
    description:
      'Creates a new subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBSubnetGroupName: v.string(),
      DBSubnetGroupDescription: v.string(),
      SubnetIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
      ),
      Action: v.literal('CreateDBSubnetGroup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateDBSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CreateDBSubnetGroup',
    description:
      'Creates a new subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CreateDBSubnetGroup'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
