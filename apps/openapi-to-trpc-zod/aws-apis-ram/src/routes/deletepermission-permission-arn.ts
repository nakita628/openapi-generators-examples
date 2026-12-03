import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletePermissionResponseSchema } from '../components'

const t = initTRPC.create()

export const deletepermissionPermissionArnRouter = t.router({
  deleteDeletepermissionPermissionArn: t.procedure
    .input(z.object({ permissionArn: z.string(), clientToken: z.string().exactOptional() }))
    .output(DeletePermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
