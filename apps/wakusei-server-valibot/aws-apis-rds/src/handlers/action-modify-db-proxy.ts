import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema, UserAuthConfigSchema } from '../components'

export const getActionModifyDBProxy = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBProxy',
    description: 'Changes the settings for an existing DB proxy.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBProxyName: v.string(),
      NewDBProxyName: v.optional(v.string()),
      Auth: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserAuthConfigSchema),
        ),
      ),
      RequireTLS: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      IdleClientTimeout: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      DebugLogging: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      RoleArn: v.optional(v.string()),
      SecurityGroups: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      Action: v.literal('ModifyDBProxy'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBProxy = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBProxy',
    description: 'Changes the settings for an existing DB proxy.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ModifyDBProxy'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
