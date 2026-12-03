import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getYearMonthJson: t.procedure
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1851),
            v.maxValue(2030),
          ),
          2016,
        ),
        month: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(12),
          ),
          1,
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          response: v.partial(
            v.object({
              docs: v.array(DocSchema),
              meta: v.partial(
                v.object({
                  hits: v.pipe(v.number(), v.integer()),
                  offset: v.pipe(v.number(), v.integer()),
                  time: v.pipe(v.number(), v.integer()),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
