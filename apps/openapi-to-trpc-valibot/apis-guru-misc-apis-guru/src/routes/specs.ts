import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { APISchema } from '../components'

const t = initTRPC.create()

export const specsRouter = t.router({
  getSpecsProviderApiJson: t.procedure
    .input(
      v.object({
        provider: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['apis.guru'] }),
        ),
        api: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['2.1.0'] }),
        ),
      }),
    )
    .output(APISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpecsProviderServiceApiJson: t.procedure
    .input(
      v.object({
        provider: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['apis.guru'] }),
        ),
        service: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['graph'] }),
        ),
        api: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['2.1.0'] }),
        ),
      }),
    )
    .output(APISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
