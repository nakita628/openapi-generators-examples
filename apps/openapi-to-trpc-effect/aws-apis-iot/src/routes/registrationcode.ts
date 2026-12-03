import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRegistrationCodeResponseSchema,
  GetRegistrationCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const registrationcodeRouter = t.router({
  getRegistrationcode: t.procedure
    .output(Schema.toStandardSchemaV1(GetRegistrationCodeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistrationcode: t.procedure
    .output(Schema.toStandardSchemaV1(DeleteRegistrationCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
