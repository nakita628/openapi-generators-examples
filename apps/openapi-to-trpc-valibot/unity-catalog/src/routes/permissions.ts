import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PermissionsChangeSchema, PermissionsListSchema, SecurableTypeSchema } from '../components'

const t = initTRPC.create()

export const permissionsRouter = t.router({
  getPermissionsSecurableTypeFullName: t.procedure
    .input(
      v.object({
        securable_type: SecurableTypeSchema,
        full_name: v.string(),
        principal: v.optional(v.string()),
      }),
    )
    .output(PermissionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPermissionsSecurableTypeFullName: t.procedure
    .input(
      v.object({
        securable_type: SecurableTypeSchema,
        full_name: v.string(),
        changes: v.pipe(
          v.array(PermissionsChangeSchema),
          v.description('Array of permissions change objects.'),
        ),
      }),
    )
    .output(PermissionsListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
