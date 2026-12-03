import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSourceServerResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteSourceServerRouter = t.router({
  postDeleteSourceServer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceServerID: Schema.String.check(
            Schema.isPattern(/^s-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 19, {
              expected: 'a string of 19 characters',
            }),
          ).annotate({ description: 'Request to delete Source Server from service by Server ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteSourceServerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
