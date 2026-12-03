import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsOpenapiJson: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsHealth: t.procedure
    .output(
      z.object({
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        service: z
          .string()
          .meta({ examples: ['docs'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['WuKongIM API Documentation Service'] })
          .exactOptional(),
        endpoints: z
          .object({
            swagger_ui: z
              .string()
              .meta({ examples: ['/docs'] })
              .exactOptional(),
            openapi_spec: z
              .string()
              .meta({ examples: ['/docs/openapi.json'] })
              .exactOptional(),
            health_check: z
              .string()
              .meta({ examples: ['/docs/health'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
