import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NativeServiceNameSchema } from '../components'

const t = initTRPC.create()

export const nativeTriggersRouter = t.router({
  postNativeTriggersServiceNameWWorkspaceIdWebhookInternalId: t.procedure
    .input(
      v.object({
        service_name: NativeServiceNameSchema,
        workspace_id: v.string(),
        internal_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.any(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
