import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ComptageReponseSchema, ComptageRequestSchema } from '../components'

const t = initTRPC.create()

export const comptageRouter = t.router({
  postComptage: t.procedure
    .input(Schema.toStandardSchemaV1(ComptageRequestSchema))
    .output(Schema.toStandardSchemaV1(ComptageReponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
