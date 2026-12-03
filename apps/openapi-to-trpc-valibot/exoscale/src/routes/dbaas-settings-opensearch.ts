import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const dbaasSettingsOpensearchRouter = t.router({
  getDbaasSettingsOpensearch: t.procedure
    .output(
      v.partial(
        v.object({
          settings: v.partial(
            v.object({
              opensearch: v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('OpenSearch configuration values'),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
