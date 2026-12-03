import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const globalSettingsRouter = t.router({
  patchGlobalSettings: t.procedure
    .input(
      z.object({
        OrganizationSharingStatus: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({ description: 'The status of organization sharing settings.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
