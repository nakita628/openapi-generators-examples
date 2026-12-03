import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePermissionResponseSchema } from '../components'

const t = initTRPC.create()

export const deletepermissionPermissionArnRouter = t.router({
  deleteDeletepermissionPermissionArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionArn: Schema.String,
          clientToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletePermissionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
