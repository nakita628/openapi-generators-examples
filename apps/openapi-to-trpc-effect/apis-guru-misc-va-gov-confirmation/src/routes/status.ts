import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VeteranStatusConfirmationSchema, VeteranStatusRequestSchema } from '../components'

const t = initTRPC.create()

export const statusRouter = t.router({
  postStatus: t.procedure
    .input(Schema.toStandardSchemaV1(VeteranStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(VeteranStatusConfirmationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
