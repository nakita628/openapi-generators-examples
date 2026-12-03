import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrgResponseSchema } from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  getOrg: t.procedure.output(Schema.toStandardSchemaV1(OrgResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
