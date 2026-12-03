import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const DeleteVcenterClientRouter = t.router({
  postDeleteVcenterClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vcenterClientID: Schema.String.check(
            Schema.isPattern(/^vcc-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 21, {
              expected: 'a string of 21 characters',
            }),
          ).annotate({ description: 'ID of resource to be deleted.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
