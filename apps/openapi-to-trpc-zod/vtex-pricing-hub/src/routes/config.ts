import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const configRouter = t.router({
  putConfig: t.procedure
    .input(
      z.object({
        an: z
          .string()
          .meta({ examples: ['apiexamples'] })
          .exactOptional(),
        active: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
          })
          .exactOptional(),
        appName: z
          .string()
          .meta({
            description: 'Name of the app that communicates with the external pricing source',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
