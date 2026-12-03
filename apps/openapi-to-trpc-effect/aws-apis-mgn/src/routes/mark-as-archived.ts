import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SourceServerSchema } from '../components'

const t = initTRPC.create()

export const MarkAsArchivedRouter = t.router({
  postMarkAsArchived: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceServerID: Schema.String.check(
            Schema.isPattern(/^s-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 19, {
              expected: 'a string of 19 characters',
            }),
          ).annotate({ description: 'Mark as archived by Source Server ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
