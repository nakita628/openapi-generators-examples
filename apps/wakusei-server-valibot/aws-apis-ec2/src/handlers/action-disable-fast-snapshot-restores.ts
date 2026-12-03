import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      AvailabilityZone: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
      SourceSnapshotId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([SnapshotIdSchema, v.any()])),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DisableFastSnapshotRestores'),
      Version: v.literal('2016-11-15'),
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
  .input(
    v.object({
      Action: v.literal('DisableFastSnapshotRestores'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
