import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      AvailabilityZone: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      ),
      SourceSnapshotId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(SnapshotIdSchema, z.any())),
      ),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DisableFastSnapshotRestores'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DisableFastSnapshotRestores'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
