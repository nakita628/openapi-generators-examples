import { initTRPC, TRPCError } from '@trpc/server'
import { GetAccountSettingsResponseSchema } from '../components'

const t = initTRPC.create()

export const _20160819Router = t.router({
  get20160819AccountSettings: t.procedure.output(GetAccountSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
