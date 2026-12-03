import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocsSchema: t.procedure
    .input(
      v.partial(
        v.object({
          format: v.picklist(['json', 'yaml']),
          lang: v.picklist([
            'de',
            'en',
            'es',
            'et',
            'fi',
            'fr',
            'it',
            'lt',
            'lv',
            'pl',
            'ru',
            'sv',
          ]),
        }),
      ),
    )
    .output(v.record(v.string(), v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
