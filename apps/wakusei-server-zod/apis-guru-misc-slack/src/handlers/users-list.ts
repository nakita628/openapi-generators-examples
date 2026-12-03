import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsResponseMetadataSchema, ObjsUserSchema } from '../components'

export const getUsersList = os
  .route({
    method: 'GET',
    path: '/users.list',
    tags: ['users'],
    description: 'Lists all users in a Slack team.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      token: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      include_locale: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({
        cache_ts: z.int(),
        members: z
          .array(ObjsUserSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        ok: DefsOkTrueSchema,
        response_metadata: ObjsResponseMetadataSchema.exactOptional(),
      })
      .meta({ description: 'Schema for successful response from users.list method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
