import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetStreamKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const GetStreamKeyRouter = t.router({
  postGetStreamKey: t.procedure
    .input(
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/)
          .min(1)
          .max(128)
          .meta({ description: 'ARN for the stream key to be retrieved.' }),
      }),
    )
    .output(GetStreamKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
