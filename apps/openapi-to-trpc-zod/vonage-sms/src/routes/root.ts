import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ErrorSchema, SMSSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postFormat: t.procedure
    .input(
      z.object({
        format: z
          .enum(['json', 'xml'])
          .default('json')
          .meta({ examples: ['json'] }),
      }),
    )
    .output(z.xor([SMSSchema, ErrorSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
