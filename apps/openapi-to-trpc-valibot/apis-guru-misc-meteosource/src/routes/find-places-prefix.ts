import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FindPlacesModelSchema, LanguageSchema } from '../components'

const t = initTRPC.create()

export const findPlacesPrefixRouter = t.router({
  getFindPlacesPrefix: t.procedure
    .input(
      v.object({
        text: v.pipe(v.string(), v.description('Place name or ZIP code')),
        language: v.pipe(
          v.optional(LanguageSchema, 'en'),
          v.description(
            'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
            ),
          ),
        ),
      }),
    )
    .output(v.array(FindPlacesModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
