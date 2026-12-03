import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IntegrationRequestSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  postIntegrations: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(v.string(), v.maxCodePoints(200)),
        notes: v.optional(v.string()),
        user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    )
    .output(IntegrationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
