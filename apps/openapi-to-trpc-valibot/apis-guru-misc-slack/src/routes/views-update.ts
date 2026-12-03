import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const viewsUpdateRouter = t.router({
  getViewsUpdate: t.procedure
    .input(
      v.partial(
        v.object({
          view_id: v.string(),
          external_id: v.string(),
          view: v.string(),
          hash: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
