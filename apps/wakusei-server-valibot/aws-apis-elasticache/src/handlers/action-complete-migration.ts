import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCompleteMigration = os
  .route({
    method: 'GET',
    path: '/#Action=CompleteMigration',
    description: 'Complete the migration of data.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ReplicationGroupId: v.string(),
      Force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CompleteMigration'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCompleteMigration = os
  .route({
    method: 'POST',
    path: '/#Action=CompleteMigration',
    description: 'Complete the migration of data.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CompleteMigration'), Version: v.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
