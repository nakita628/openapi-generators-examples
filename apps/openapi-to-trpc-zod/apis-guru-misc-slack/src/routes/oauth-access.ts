import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const oauthAccessRouter = t.router({
  getOauthAccess: t.procedure
    .input(
      z.object({
        client_id: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
        code: z.string().exactOptional(),
        redirect_uri: z.string().exactOptional(),
        single_channel: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .looseObject({ ok: DefsOkTrueSchema })
        .meta({
          description:
            'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
