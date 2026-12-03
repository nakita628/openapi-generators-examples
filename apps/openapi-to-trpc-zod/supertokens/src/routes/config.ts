import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StatusOKSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure
    .input(
      z.object({
        pid: z
          .string()
          .meta({ examples: [21307] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          path: z
            .string()
            .meta({ examples: ['/usr/lib/supertokens/config.yaml'] })
            .exactOptional(),
        }),
        z.object({ status: z.literal('NOT_ALLOWED').exactOptional() }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
