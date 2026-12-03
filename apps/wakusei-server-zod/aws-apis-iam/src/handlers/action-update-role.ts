import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionUpdateRole = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateRole',
    description: 'Updates the description or maximum session duration setting of a role.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      RoleName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(64),
      Description: z
        .string()
        .regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
        .max(1000)
        .exactOptional(),
      MaxSessionDuration: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(3600).max(43200),
        )
        .exactOptional(),
      Action: z.literal('UpdateRole'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateRole = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateRole',
    description: 'Updates the description or maximum session duration setting of a role.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('UpdateRole'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
