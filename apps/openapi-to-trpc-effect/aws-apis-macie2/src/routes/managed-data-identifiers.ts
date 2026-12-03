import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListManagedDataIdentifiersResponseSchema } from '../components'

const t = initTRPC.create()

export const managedDataIdentifiersRouter = t.router({
  postManagedDataIdentifiersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(ListManagedDataIdentifiersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
