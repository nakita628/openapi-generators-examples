import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateFromAdministratorAccountResponseSchema,
  GetAdministratorAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const administratorRouter = t.router({
  postAdministratorDisassociate: t.procedure
    .output(Schema.toStandardSchemaV1(DisassociateFromAdministratorAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministrator: t.procedure
    .output(Schema.toStandardSchemaV1(GetAdministratorAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
