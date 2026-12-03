import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, HostReservationIdSchema } from '../components'

export const getActionDescribeHostReservations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeHostReservations',
    description: 'Describes reservations that are associated with Dedicated Hosts in your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      HostReservationIdSet: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(HostReservationIdSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeHostReservations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeHostReservations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeHostReservations',
    description: 'Describes reservations that are associated with Dedicated Hosts in your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeHostReservations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
