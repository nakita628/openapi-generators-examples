import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubmissionSchema } from '../components'

const t = initTRPC.create()

export const formsRouter = t.router({
  getFormsFormIdSubmissions: t.procedure
    .input(
      z.object({
        form_id: z.string(),
        page: z.int32().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(SubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
