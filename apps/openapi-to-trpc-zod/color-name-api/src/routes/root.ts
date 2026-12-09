import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(
      z.object({
        name: z
          .string()
          .meta({ examples: ['Color Name API'] })
          .exactOptional(),
        version: z
          .string()
          .meta({ examples: ['v1'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['API for getting human-friendly names for hex colors'] })
          .exactOptional(),
        endpoints: z
          .object({
            colors: z
              .string()
              .meta({ examples: ['/v1/?values=ff0000,00ff00'] })
              .exactOptional(),
            colorsByPath: z
              .string()
              .meta({ examples: ['/v1/ff0000,00ff00'] })
              .exactOptional(),
            names: z
              .string()
              .meta({ examples: ['/v1/names/:query'] })
              .exactOptional(),
            lists: z
              .string()
              .meta({ examples: ['/v1/lists/'] })
              .exactOptional(),
            swatch: z
              .string()
              .meta({ examples: ['/v1/swatch/?color=ff0000&name=Red'] })
              .exactOptional(),
            docs: z
              .string()
              .meta({ examples: ['/v1/docs/'] })
              .exactOptional(),
            health: z
              .string()
              .meta({ examples: ['/health'] })
              .exactOptional(),
          })
          .exactOptional(),
        documentation: z
          .string()
          .meta({ examples: ['/openapi.yaml'] })
          .exactOptional(),
        source: z
          .string()
          .meta({ examples: ['https://github.com/meodai/color-name-api'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
