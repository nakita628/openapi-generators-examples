import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema, UserAuthConfigSchema } from '../components'

export const getActionModifyDBProxy = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBProxy',
    description: 'Changes the settings for an existing DB proxy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBProxyName: z.string(),
      NewDBProxyName: z.string().exactOptional(),
      Auth: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserAuthConfigSchema),
        )
        .exactOptional(),
      RequireTLS: z.stringbool().exactOptional(),
      IdleClientTimeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      DebugLogging: z.stringbool().exactOptional(),
      RoleArn: z.string().exactOptional(),
      SecurityGroups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      Action: z.literal('ModifyDBProxy'),
      Version: z.literal('2014-10-31'),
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
  .input(z.object({ Action: z.literal('ModifyDBProxy'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
