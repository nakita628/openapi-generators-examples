import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ScheduleDefinitions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      ScheduleIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      ScheduleDescription: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      NextInvocations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Action: v.literal('CreateSnapshotSchedule'),
      Version: v.literal('2012-12-01'),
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
    v.object({ Action: v.literal('CreateSnapshotSchedule'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
