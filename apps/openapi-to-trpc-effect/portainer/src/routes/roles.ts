import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PortainerRoleSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PortainerRoleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
