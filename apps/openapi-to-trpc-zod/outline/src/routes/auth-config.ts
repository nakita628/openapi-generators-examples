import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const authConfigRouter = t.router({
  postAuthConfig: t.procedure
    .output(
      z.object({
        data: z
          .object({
            name: z
              .string()
              .meta({ examples: ['Acme Inc'] })
              .exactOptional(),
            hostname: z
              .string()
              .meta({ examples: ['acme-inc.getoutline.com'] })
              .exactOptional(),
            services: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['slack'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Slack'] })
                    .exactOptional(),
                  authUrl: z
                    .string()
                    .meta({ examples: ['https://acme-inc.getoutline.com/auth/slack'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
