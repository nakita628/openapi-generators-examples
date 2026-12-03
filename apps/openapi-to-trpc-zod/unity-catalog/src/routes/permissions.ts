import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PermissionsChangeSchema, PermissionsListSchema, SecurableTypeSchema } from '../components'

const t = initTRPC.create()

export const permissionsRouter = t.router({
  getPermissionsSecurableTypeFullName: t.procedure
    .input(
      z.object({
        securable_type: SecurableTypeSchema,
        full_name: z.string(),
        principal: z.string().exactOptional(),
      }),
    )
    .output(PermissionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPermissionsSecurableTypeFullName: t.procedure
    .input(
      z.object({
        securable_type: SecurableTypeSchema,
        full_name: z.string(),
        changes: z
          .array(PermissionsChangeSchema)
          .meta({ description: 'Array of permissions change objects.' }),
      }),
    )
    .output(PermissionsListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
