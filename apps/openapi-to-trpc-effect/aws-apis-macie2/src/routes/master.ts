import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateFromMasterAccountResponseSchema,
  GetMasterAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const masterRouter = t.router({
  postMasterDisassociate: t.procedure
    .output(Schema.toStandardSchemaV1(DisassociateFromMasterAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMaster: t.procedure
    .output(Schema.toStandardSchemaV1(GetMasterAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
