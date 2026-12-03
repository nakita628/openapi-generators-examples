import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PetSchema } from '../components'

const t = initTRPC.create()

export const xExplorerEnabledRouter = t.router({
  postXExplorerEnabled: t.procedure.input(Schema.toStandardSchemaV1(PetSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchXExplorerEnabled: t.procedure.input(Schema.toStandardSchemaV1(PetSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
