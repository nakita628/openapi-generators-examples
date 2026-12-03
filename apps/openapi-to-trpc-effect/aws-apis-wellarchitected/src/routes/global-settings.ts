import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const globalSettingsRouter = t.router({
  patchGlobalSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OrganizationSharingStatus: Schema.optionalKey(
            Schema.Literals(['ENABLED', 'DISABLED']).annotate({
              description: 'The status of organization sharing settings.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
