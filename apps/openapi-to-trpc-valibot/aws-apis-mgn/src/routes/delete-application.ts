import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteApplicationRouter = t.router({
  postDeleteApplication: t.procedure
    .input(
      v.object({
        applicationID: v.pipe(
          v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Application ID.'),
        ),
      }),
    )
    .output(DeleteApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
