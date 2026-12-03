import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubmissionSchema } from '../components'

const t = initTRPC.create()

export const formsRouter = t.router({
  getFormsFormIdSubmissions: t.procedure
    .input(
      v.object({
        form_id: v.string(),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(SubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
