import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountSchema, PatchOperationSchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure.output(AccountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAccount: t.procedure
    .input(
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
