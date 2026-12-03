import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const environmentVariablesRouter = t.router({
  getEnvironmentVariables: t.procedure
    .output(
      z.array(
        z.object({
          name: z
            .string()
            .meta({
              description: 'The name of the environment variable',
              examples: ['MY_SECRET_KEY'],
            })
            .exactOptional(),
          value: z
            .string()
            .meta({
              description: 'The value of the environment variable',
              examples: ['SK_373892NSHFNCOWFO...'],
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
