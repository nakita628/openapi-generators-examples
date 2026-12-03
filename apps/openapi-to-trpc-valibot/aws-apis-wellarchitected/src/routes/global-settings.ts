import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const globalSettingsRouter = t.router({
  patchGlobalSettings: t.procedure
    .input(
      v.partial(
        v.object({
          OrganizationSharingStatus: v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description('The status of organization sharing settings.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
