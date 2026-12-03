import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const oauthAccessRouter = t.router({
  getOauthAccess: t.procedure
    .input(
      v.partial(
        v.object({
          client_id: v.string(),
          client_secret: v.string(),
          code: v.string(),
          redirect_uri: v.string(),
          single_channel: v.boolean(),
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
