import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const DeleteVcenterClientRouter = t.router({
  postDeleteVcenterClient: t.procedure
    .input(
      v.object({
        vcenterClientID: v.pipe(
          v.pipe(v.string(), v.regex(/^vcc-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('ID of resource to be deleted.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
