import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IgnoredParametersSuccessSchema } from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  patchSettings: t.procedure
    .output(Schema.toStandardSchemaV1(IgnoredParametersSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
