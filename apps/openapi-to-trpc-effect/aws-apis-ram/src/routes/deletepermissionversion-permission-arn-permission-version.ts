import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePermissionVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const deletepermissionversionPermissionArnPermissionVersionRouter = t.router({
  deleteDeletepermissionversionPermissionArnPermissionVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionArn: Schema.String,
          permissionVersion: Schema.Number.check(Schema.isInt()),
          clientToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletePermissionVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
