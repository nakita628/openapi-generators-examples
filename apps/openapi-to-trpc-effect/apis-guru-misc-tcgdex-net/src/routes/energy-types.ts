import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const energyTypesRouter = t.router({
  getEnergyTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnergyTypesEnergyType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'energy-type': Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CardResumeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
