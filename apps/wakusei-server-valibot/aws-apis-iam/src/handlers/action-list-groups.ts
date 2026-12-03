import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListGroups = os
  .route({
    method: 'GET',
    path: '/#Action=ListGroups',
    description:
      '<p>Lists the IAM groups that have the specified path prefix.</p> <p> You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PathPrefix: v.optional(
        v.pipe(
          v.string(),
          v.regex(/\u002F[\u0021-\u007F]*/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      ),
      Marker: v.optional(
        v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
      ),
      MaxItems: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      Action: v.literal('ListGroups'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListGroups = os
  .route({
    method: 'POST',
    path: '/#Action=ListGroups',
    description:
      '<p>Lists the IAM groups that have the specified path prefix.</p> <p> You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxItems: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('ListGroups'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
