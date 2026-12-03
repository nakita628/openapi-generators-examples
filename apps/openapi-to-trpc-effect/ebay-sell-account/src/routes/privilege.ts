import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SellingPrivilegesSchema } from '../components'

const t = initTRPC.create()

export const privilegeRouter = t.router({
  getPrivilege: t.procedure.output(Schema.toStandardSchemaV1(SellingPrivilegesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
