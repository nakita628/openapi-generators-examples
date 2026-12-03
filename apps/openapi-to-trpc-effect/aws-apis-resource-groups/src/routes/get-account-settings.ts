import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAccountSettingsOutputSchema } from '../components'

const t = initTRPC.create()

export const getAccountSettingsRouter = t.router({
  postGetAccountSettings: t.procedure
    .output(Schema.toStandardSchemaV1(GetAccountSettingsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
