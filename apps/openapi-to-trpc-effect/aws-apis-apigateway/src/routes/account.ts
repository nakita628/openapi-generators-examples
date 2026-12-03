import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountSchema, PatchOperationSchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure.output(Schema.toStandardSchemaV1(AccountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          patchOperations: Schema.optionalKey(
            Schema.Array(PatchOperationSchema).annotate({
              description:
                'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
