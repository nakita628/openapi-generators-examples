import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PermissionsChangeSchema, PermissionsListSchema, SecurableTypeSchema } from '../components'

const t = initTRPC.create()

export const permissionsRouter = t.router({
  getPermissionsSecurableTypeFullName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          securable_type: SecurableTypeSchema,
          full_name: Schema.String,
          principal: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPermissionsSecurableTypeFullName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          securable_type: SecurableTypeSchema,
          full_name: Schema.String,
          changes: Schema.Array(PermissionsChangeSchema).annotate({
            description: 'Array of permissions change objects.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionsListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
