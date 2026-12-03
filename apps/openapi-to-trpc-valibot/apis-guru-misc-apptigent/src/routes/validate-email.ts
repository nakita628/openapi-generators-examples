import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const ValidateEmailRouter = t.router({
  postValidateEmail: t.procedure
    .input(
      v.pipe(
        v.object({ source: v.pipe(v.string(), v.description('String variable or text value')) }),
        v.metadata({ examples: [{ source: 'some user @ bademail-com' }] }),
      ),
    )
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
