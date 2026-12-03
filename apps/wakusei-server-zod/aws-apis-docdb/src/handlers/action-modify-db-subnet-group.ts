import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DBSubnetGroupName: z.string(),
      DBSubnetGroupDescription: z.string().exactOptional(),
      SubnetIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      ),
      Action: z.literal('ModifyDBSubnetGroup'),
      Version: z.literal('2014-10-31'),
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
  .input(z.object({ Action: z.literal('ModifyDBSubnetGroup'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
