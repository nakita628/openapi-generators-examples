import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateSourceServersResponseSchema, SourceServerIDSchema } from '../components'

const t = initTRPC.create()

export const DisassociateSourceServersRouter = t.router({
  postDisassociateSourceServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationID: Schema.String.check(
            Schema.isPattern(/^app-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 21, {
              expected: 'a string of 21 characters',
            }),
          ).annotate({ description: 'Application ID.' }),
          sourceServerIDs: Schema.Array(SourceServerIDSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({ description: 'Source server IDs list.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateSourceServersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
