import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPrivileges = os
  .route({
    method: 'GET',
    path: '/privileges',
    description:
      'Returns the earnable privileges on a site.\n \nPrivileges define abilities a user can earn (via reputation) on any Stack Exchange site.\n \nWhile fairly stable, over time they do change. New ones are introduced with new features, and the reputation requirements change as a site matures.\n \nThis method returns a list of privileges.\n',
  })
  .input(
    v.object({
      pagesize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filter: v.optional(v.string()),
      callback: v.optional(v.string()),
      site: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
