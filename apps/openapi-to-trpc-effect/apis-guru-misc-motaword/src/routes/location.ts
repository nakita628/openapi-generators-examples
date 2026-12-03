import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LocationUpdateContentSchema, OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const locationRouter = t.router({
  postLocation: t.procedure
    .input(Schema.toStandardSchemaV1(LocationUpdateContentSchema))
    .output(Schema.toStandardSchemaV1(OperationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
