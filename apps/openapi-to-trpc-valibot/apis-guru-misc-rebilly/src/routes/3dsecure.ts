import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ThreeDSecureSchema } from '../components'

const t = initTRPC.create()

export const _3dsecureRouter = t.router({
  get3dsecure: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
        }),
      ),
    )
    .output(v.array(ThreeDSecureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3dsecure: t.procedure
    .input(ThreeDSecureSchema)
    .output(ThreeDSecureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3dsecureId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(ThreeDSecureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
