import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteSourceServerResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteSourceServerRouter = t.router({
  postDeleteSourceServer: t.procedure
    .input(
      v.object({
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Request to delete Source Server from service by Server ID.'),
        ),
      }),
    )
    .output(DeleteSourceServerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
