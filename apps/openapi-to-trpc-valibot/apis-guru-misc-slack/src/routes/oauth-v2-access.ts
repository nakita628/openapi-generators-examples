import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const oauthV2AccessRouter = t.router({
  getOauthV2Access: t.procedure
    .input(
      v.object({
        client_id: v.optional(v.string()),
        client_secret: v.optional(v.string()),
        code: v.string(),
        redirect_uri: v.optional(v.string()),
      }),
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
