import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetDelegationsResponseSchema } from '../components'

const t = initTRPC.create()

export const delegationsRouter = t.router({
  getDelegations: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/=]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Max results in the page.'),
          ),
        }),
      ),
    )
    .output(GetDelegationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
