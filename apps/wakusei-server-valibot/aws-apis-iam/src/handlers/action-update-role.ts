import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionUpdateRole = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateRole',
    description: 'Updates the description or maximum session duration setting of a role.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      Description: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/),
          v.maxCodePoints(1000),
        ),
      ),
      MaxSessionDuration: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 3600, maximum: 43200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(3600),
          v.maxValue(43200),
        ),
      ),
      Action: v.literal('UpdateRole'),
      Version: v.literal('2010-05-08'),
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
  .input(v.object({ Action: v.literal('UpdateRole'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
