import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure
    .input(
      v.pipe(
        v.object({
          public: v.pipe(
            v.object({
              customSessionKeys: v.pipe(
                v.optional(
                  v.object({
                    value: v.pipe(
                      v.optional(v.string(), ''),
                      v.description('Order Configuration criteria'),
                    ),
                  }),
                  { value: '{"state":"ES","orderType":"res"}' },
                ),
                v.description('Contains every schema criteria. This is a serialized JSON object'),
              ),
            }),
            v.description('Object to register session criteria'),
          ),
        }),
        v.description(''),
      ),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
