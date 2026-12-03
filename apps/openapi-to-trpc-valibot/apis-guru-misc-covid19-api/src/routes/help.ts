import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const helpRouter = t.router({
  getHelpCountries: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') }))
    .output(
      v.array(
        v.partial(
          v.object({
            'alpha-2-code': v.string(),
            'alpha-3-code': v.string(),
            latitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            longitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            name: v.string(),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
