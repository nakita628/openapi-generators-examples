import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const configRouter = t.router({
  putConfig: t.procedure
    .input(
      v.object({
        an: v.optional(v.pipe(v.string(), v.metadata({ examples: ['apiexamples'] }))),
        active: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
          ),
        ),
        appName: v.pipe(
          v.string(),
          v.description('Name of the app that communicates with the external pricing source'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
