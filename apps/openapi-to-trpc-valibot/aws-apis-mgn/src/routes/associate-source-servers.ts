import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociateSourceServersResponseSchema, SourceServerIDSchema } from '../components'

const t = initTRPC.create()

export const AssociateSourceServersRouter = t.router({
  postAssociateSourceServers: t.procedure
    .input(
      v.object({
        applicationID: v.pipe(
          v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Application ID.'),
        ),
        sourceServerIDs: v.pipe(
          v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(50)),
          v.description('Source server IDs list.'),
        ),
      }),
    )
    .output(AssociateSourceServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
