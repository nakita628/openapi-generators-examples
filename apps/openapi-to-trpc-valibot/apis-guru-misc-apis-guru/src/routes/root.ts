import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { APIsSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getProviderJson: t.procedure
    .input(
      v.object({
        provider: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['apis.guru'] }),
        ),
      }),
    )
    .output(APIsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProviderServicesJson: t.procedure
    .input(
      v.object({
        provider: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['apis.guru'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(0))), v.minLength(1)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
