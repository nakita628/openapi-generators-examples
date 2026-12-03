import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionModifyDBSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBSubnetGroup',
    description:
      'Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBSubnetGroupName: v.string(),
      DBSubnetGroupDescription: v.optional(v.string()),
      SubnetIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
      Action: v.literal('ModifyDBSubnetGroup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBSubnetGroup',
    description:
      'Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ModifyDBSubnetGroup'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
