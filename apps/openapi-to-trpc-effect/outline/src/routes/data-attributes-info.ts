import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DataAttributeSchema } from '../components'

const t = initTRPC.create()

export const dataAttributesInfoRouter = t.router({
  postDataAttributesInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the data attribute.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DataAttributeSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
