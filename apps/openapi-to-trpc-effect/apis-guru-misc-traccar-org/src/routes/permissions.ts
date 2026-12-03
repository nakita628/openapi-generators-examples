import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PermissionSchema } from '../components'

const t = initTRPC.create()

export const permissionsRouter = t.router({
  postPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(PermissionSchema))
    .output(Schema.toStandardSchemaV1(PermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissions: t.procedure.input(Schema.toStandardSchemaV1(PermissionSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
