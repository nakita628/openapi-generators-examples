import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteSnapshotSchedule = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSnapshotSchedule',
    description: 'Deletes a snapshot schedule.',
    successDescription: 'Success',
  })
  .input(
    type({
      ScheduleIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DeleteSnapshotSchedule'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteSnapshotSchedule = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteSnapshotSchedule',
    description: 'Deletes a snapshot schedule.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteSnapshotSchedule'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
