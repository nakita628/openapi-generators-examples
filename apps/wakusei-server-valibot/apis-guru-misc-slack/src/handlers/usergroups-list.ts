import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

export const getUsergroupsList = os
  .route({
    method: 'GET',
    path: '/usergroups.list',
    tags: ['usergroups'],
    description: 'List all User Groups for a team',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      include_users: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      token: v.string(),
      include_count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_disabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema, usergroups: v.array(ObjsSubteamSchema) }),
      v.description('Schema for successful response from usergroups.list method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
