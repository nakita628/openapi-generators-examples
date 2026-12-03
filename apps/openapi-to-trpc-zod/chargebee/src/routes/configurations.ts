import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConfigurationSchema } from '../components'

const t = initTRPC.create()

export const configurationsRouter = t.router({
  getConfigurations: t.procedure
    .output(
      z
        .object({
          configurations: z
            .array(
              ConfigurationSchema.meta({
                description: 'Resource object representing configuration',
              }),
            )
            .meta({
              description: 'Resource object representing configuration\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
