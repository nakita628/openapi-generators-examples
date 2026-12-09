import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Color Name API'] })),
          version: v.pipe(v.string(), v.metadata({ examples: ['v1'] })),
          description: v.pipe(
            v.string(),
            v.metadata({ examples: ['API for getting human-friendly names for hex colors'] }),
          ),
          endpoints: v.partial(
            v.object({
              colors: v.pipe(v.string(), v.metadata({ examples: ['/v1/?values=ff0000,00ff00'] })),
              colorsByPath: v.pipe(v.string(), v.metadata({ examples: ['/v1/ff0000,00ff00'] })),
              names: v.pipe(v.string(), v.metadata({ examples: ['/v1/names/:query'] })),
              lists: v.pipe(v.string(), v.metadata({ examples: ['/v1/lists/'] })),
              swatch: v.pipe(
                v.string(),
                v.metadata({ examples: ['/v1/swatch/?color=ff0000&name=Red'] }),
              ),
              docs: v.pipe(v.string(), v.metadata({ examples: ['/v1/docs/'] })),
              health: v.pipe(v.string(), v.metadata({ examples: ['/health'] })),
            }),
          ),
          documentation: v.pipe(v.string(), v.metadata({ examples: ['/openapi.yaml'] })),
          source: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://github.com/meodai/color-name-api'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
