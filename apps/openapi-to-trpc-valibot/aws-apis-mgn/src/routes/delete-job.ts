import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteJobResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteJobRouter = t.router({
  postDeleteJob: t.procedure
    .input(
      v.object({
        jobID: v.pipe(
          v.pipe(v.string(), v.regex(/^mgnjob-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
          v.description('Request to delete Job from service by Job ID.'),
        ),
      }),
    )
    .output(DeleteJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
