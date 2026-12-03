import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommonModelsCoreSystemSchema } from '../components'

const t = initTRPC.create()

export const UserSystemOverridesRouter = t.router({
  getUserSystemOverrides: t.procedure
    .output(
      z.object({
        Response: z.record(z.string(), CommonModelsCoreSystemSchema).exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
