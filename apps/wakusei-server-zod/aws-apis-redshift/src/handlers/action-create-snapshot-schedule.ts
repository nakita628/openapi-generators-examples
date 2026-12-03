import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

export const getActionCreateSnapshotSchedule = os
  .route({
    method: 'GET',
    path: '/#Action=CreateSnapshotSchedule',
    description:
      'Create a snapshot schedule that can be associated to a cluster and which overrides the default system backup schedule. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ScheduleDefinitions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      ScheduleIdentifier: z.string().max(2147483647).exactOptional(),
      ScheduleDescription: z.string().max(2147483647).exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      NextInvocations: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('CreateSnapshotSchedule'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateSnapshotSchedule = os
  .route({
    method: 'POST',
    path: '/#Action=CreateSnapshotSchedule',
    description:
      'Create a snapshot schedule that can be associated to a cluster and which overrides the default system backup schedule. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateSnapshotSchedule'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
