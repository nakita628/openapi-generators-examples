import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CommPrefsInputSchema } from '../components'

const t = initTRPC.create()

export const setupCommPrefsRouter = t.router({
  postSetupCommPrefs: t.procedure
    .input(Schema.toStandardSchemaV1(CommPrefsInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
