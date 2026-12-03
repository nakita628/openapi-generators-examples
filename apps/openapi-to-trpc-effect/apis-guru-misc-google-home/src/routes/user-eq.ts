import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetEqualizerValuesRequestSchema } from '../components'

const t = initTRPC.create()

export const userEqRouter = t.router({
  postUserEqSetEqualizer: t.procedure
    .input(Schema.toStandardSchemaV1(SetEqualizerValuesRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
