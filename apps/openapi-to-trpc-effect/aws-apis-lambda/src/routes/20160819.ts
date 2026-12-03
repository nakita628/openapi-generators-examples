import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAccountSettingsResponseSchema } from '../components'

const t = initTRPC.create()

export const _20160819Router = t.router({
  get20160819AccountSettings: t.procedure
    .output(Schema.toStandardSchemaV1(GetAccountSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
