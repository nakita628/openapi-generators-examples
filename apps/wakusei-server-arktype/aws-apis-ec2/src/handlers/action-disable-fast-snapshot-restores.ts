import { os } from '@orpc/server'
import { type } from 'arktype'
import { SnapshotIdSchema, StringSchema } from '../components'

export const getActionDisableFastSnapshotRestores = os
  .route({
    method: 'GET',
    path: '/#Action=DisableFastSnapshotRestores',
    description:
      'Disables fast snapshot restores for the specified snapshots in the specified Availability Zones.',
    successDescription: 'Success',
  })
  .input(
    type({
      AvailabilityZone: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      SourceSnapshotId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SnapshotIdSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DisableFastSnapshotRestores'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableFastSnapshotRestores = os
  .route({
    method: 'POST',
    path: '/#Action=DisableFastSnapshotRestores',
    description:
      'Disables fast snapshot restores for the specified snapshots in the specified Availability Zones.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DisableFastSnapshotRestores'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
