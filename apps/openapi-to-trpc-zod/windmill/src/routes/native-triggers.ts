import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NativeServiceNameSchema } from '../components'

const t = initTRPC.create()

export const nativeTriggersRouter = t.router({
  postNativeTriggersServiceNameWWorkspaceIdWebhookInternalId: t.procedure
    .input(
      z.object({
        service_name: NativeServiceNameSchema,
        workspace_id: z.string(),
        internal_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.any(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
