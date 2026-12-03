import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AllocationListStubSchema } from '../components'

const t = initTRPC.create()

export const allocationsRouter = t.router({
  getAllocations: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          next_token: v.string(),
          resources: v.boolean(),
          task_states: v.boolean(),
        }),
      ),
    )
    .output(v.array(AllocationListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
