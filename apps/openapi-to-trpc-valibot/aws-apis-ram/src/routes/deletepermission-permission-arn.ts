import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeletePermissionResponseSchema } from '../components'

const t = initTRPC.create()

export const deletepermissionPermissionArnRouter = t.router({
  deleteDeletepermissionPermissionArn: t.procedure
    .input(v.object({ permissionArn: v.string(), clientToken: v.optional(v.string()) }))
    .output(DeletePermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
