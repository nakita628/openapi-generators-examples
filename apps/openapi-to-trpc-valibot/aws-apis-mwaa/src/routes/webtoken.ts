import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateWebLoginTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const webtokenRouter = t.router({
  postWebtokenName: t.procedure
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
    .output(CreateWebLoginTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
