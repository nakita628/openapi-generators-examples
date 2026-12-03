import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeletePermissionVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const deletepermissionversionPermissionArnPermissionVersionRouter = t.router({
  deleteDeletepermissionversionPermissionArnPermissionVersion: t.procedure
    .input(
      v.object({
        permissionArn: v.string(),
        permissionVersion: v.pipe(v.number(), v.integer()),
        clientToken: v.optional(v.string()),
      }),
    )
    .output(DeletePermissionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
