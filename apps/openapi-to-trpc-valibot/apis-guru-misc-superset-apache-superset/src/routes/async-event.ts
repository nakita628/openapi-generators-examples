import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const asyncEventRouter = t.router({
  getAsyncEvent: t.procedure
    .input(v.partial(v.object({ last_id: v.string() })))
    .output(
      v.partial(
        v.object({
          result: v.array(
            v.partial(
              v.object({
                channel_id: v.string(),
                errors: v.array(v.object({})),
                id: v.string(),
                job_id: v.string(),
                result_url: v.string(),
                status: v.string(),
                user_id: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
