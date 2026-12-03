import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'ScheduleDefinitions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'ScheduleIdentifier?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'ScheduleDescription?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'NextInvocations?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'CreateSnapshotSchedule'"),
      Version: type("'2012-12-01'"),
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
  .input(type({ Action: type("'CreateSnapshotSchedule'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
