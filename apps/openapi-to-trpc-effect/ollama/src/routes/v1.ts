import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SystemOneRequestSchema, SystemOneResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Systemone: t.procedure
    .input(Schema.toStandardSchemaV1(SystemOneRequestSchema))
    .output(Schema.toStandardSchemaV1(SystemOneResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
