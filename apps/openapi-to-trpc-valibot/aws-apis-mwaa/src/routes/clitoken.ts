import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateCliTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const clitokenRouter = t.router({
  postClitokenName: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(80),
        ),
      }),
    )
    .output(CreateCliTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
