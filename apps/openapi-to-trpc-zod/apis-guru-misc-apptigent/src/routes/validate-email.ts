import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const ValidateEmailRouter = t.router({
  postValidateEmail: t.procedure
    .input(
      z
        .object({ source: z.string().meta({ description: 'String variable or text value' }) })
        .meta({ examples: [{ source: 'some user @ bademail-com' }] }),
    )
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
