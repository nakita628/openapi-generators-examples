import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionModifyDBClusterEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBClusterEndpoint',
    description:
      '<p>Modifies the properties of an endpoint in an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBClusterEndpointIdentifier: z.string(),
      EndpointType: z.string().exactOptional(),
      StaticMembers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      ExcludedMembers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      Action: z.literal('ModifyDBClusterEndpoint'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBClusterEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBClusterEndpoint',
    description:
      '<p>Modifies the properties of an endpoint in an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ModifyDBClusterEndpoint'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
