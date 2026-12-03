import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResponseMessageSchema } from '../components'

const t = initTRPC.create()

export const institutionRouter = t.router({
  postInstitutionHrfeedUpload: t.procedure
    .output(Schema.toStandardSchemaV1(ResponseMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
