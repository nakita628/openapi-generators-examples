import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApplicationGetRequestSchema, ApplicationGetResponseSchema } from '../components'

const t = initTRPC.create()

export const applicationRouter = t.router({
  postApplicationGet: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ApplicationGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
