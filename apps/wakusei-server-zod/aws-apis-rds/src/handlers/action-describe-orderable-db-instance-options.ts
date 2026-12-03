import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeOrderableDBInstanceOptions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeOrderableDBInstanceOptions',
    description:
      'Returns a list of orderable DB instance options for the specified DB engine, DB engine version, and DB instance class.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Engine: z.string(),
      EngineVersion: z.string().exactOptional(),
      DBInstanceClass: z.string().exactOptional(),
      LicenseModel: z.string().exactOptional(),
      AvailabilityZoneGroup: z.string().exactOptional(),
      Vpc: z.stringbool().exactOptional(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeOrderableDBInstanceOptions'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeOrderableDBInstanceOptions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeOrderableDBInstanceOptions',
    description:
      'Returns a list of orderable DB instance options for the specified DB engine, DB engine version, and DB instance class.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeOrderableDBInstanceOptions'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
