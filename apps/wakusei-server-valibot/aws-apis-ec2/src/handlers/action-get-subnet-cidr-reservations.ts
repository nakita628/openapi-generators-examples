import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

export const getActionGetSubnetCidrReservations = os
  .route({
    method: 'GET',
    path: '/#Action=GetSubnetCidrReservations',
    description: 'Gets information about the subnet CIDR reservations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      SubnetId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      NextToken: v.optional(v.string()),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 5, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(1000),
        ),
      ),
      Action: v.literal('GetSubnetCidrReservations'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetSubnetCidrReservations = os
  .route({
    method: 'POST',
    path: '/#Action=GetSubnetCidrReservations',
    description: 'Gets information about the subnet CIDR reservations.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('GetSubnetCidrReservations'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
