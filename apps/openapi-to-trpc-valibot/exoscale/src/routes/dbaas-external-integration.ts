import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DbaasExternalIntegrationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalIntegrationRouter = t.router({
  getDbaasExternalIntegrationIntegrationId: t.procedure
    .input(
      v.object({
        'integration-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DbaasExternalIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
