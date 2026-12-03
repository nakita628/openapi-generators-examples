import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionModifySnapshotSchedule = os
  .route({
    method: 'GET',
    path: '/#Action=ModifySnapshotSchedule',
    description:
      'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
    successDescription: 'Success',
  })
  .input(
    type({
      ScheduleIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      ScheduleDefinitions: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      Action: type("'ModifySnapshotSchedule'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifySnapshotSchedule = os
  .route({
    method: 'POST',
    path: '/#Action=ModifySnapshotSchedule',
    description:
      'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifySnapshotSchedule'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
