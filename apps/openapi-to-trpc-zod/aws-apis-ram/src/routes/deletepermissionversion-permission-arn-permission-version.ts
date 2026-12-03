import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletePermissionVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const deletepermissionversionPermissionArnPermissionVersionRouter = t.router({
  deleteDeletepermissionversionPermissionArnPermissionVersion: t.procedure
    .input(
      z.object({
        permissionArn: z.string(),
        permissionVersion: z.int(),
        clientToken: z.string().exactOptional(),
      }),
    )
    .output(DeletePermissionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
