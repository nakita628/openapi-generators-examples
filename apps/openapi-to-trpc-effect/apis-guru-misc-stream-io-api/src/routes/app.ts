import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetApplicationResponseSchema, ResponseSchema, UpdateAppRequestSchema } from '../components'

const t = initTRPC.create()

export const appRouter = t.router({
  getApp: t.procedure.output(Schema.toStandardSchemaV1(GetApplicationResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApp: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAppRequestSchema))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
