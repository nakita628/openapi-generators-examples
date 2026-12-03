import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListAccountAliases = os
  .route({
    method: 'GET',
    path: '/#Action=ListAccountAliases',
    description:
      'Lists the account alias associated with the Amazon Web Services account (Note: you can have only one). For information about using an Amazon Web Services account alias, see <a href="https://docs.aws.amazon.com/signin/latest/userguide/CreateAccountAlias.html">Creating, deleting, and listing an Amazon Web Services account alias</a> in the <i>Amazon Web Services Sign-In User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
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
      Action: v.literal('ListAccountAliases'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListAccountAliases = os
  .route({
    method: 'POST',
    path: '/#Action=ListAccountAliases',
    description:
      'Lists the account alias associated with the Amazon Web Services account (Note: you can have only one). For information about using an Amazon Web Services account alias, see <a href="https://docs.aws.amazon.com/signin/latest/userguide/CreateAccountAlias.html">Creating, deleting, and listing an Amazon Web Services account alias</a> in the <i>Amazon Web Services Sign-In User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxItems: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('ListAccountAliases'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
