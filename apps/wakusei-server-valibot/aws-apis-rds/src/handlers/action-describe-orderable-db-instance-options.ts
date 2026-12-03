import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Engine: v.string(),
      EngineVersion: v.optional(v.string()),
      DBInstanceClass: v.optional(v.string()),
      LicenseModel: v.optional(v.string()),
      AvailabilityZoneGroup: v.optional(v.string()),
      Vpc: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeOrderableDBInstanceOptions'),
      Version: v.literal('2014-10-31'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeOrderableDBInstanceOptions'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
