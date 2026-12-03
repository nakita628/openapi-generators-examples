import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsOpenapiJson: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsHealth: t.procedure
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          service: v.pipe(v.string(), v.metadata({ examples: ['docs'] })),
          description: v.pipe(
            v.string(),
            v.metadata({ examples: ['WuKongIM API Documentation Service'] }),
          ),
          endpoints: v.partial(
            v.object({
              swagger_ui: v.pipe(v.string(), v.metadata({ examples: ['/docs'] })),
              openapi_spec: v.pipe(v.string(), v.metadata({ examples: ['/docs/openapi.json'] })),
              health_check: v.pipe(v.string(), v.metadata({ examples: ['/docs/health'] })),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
