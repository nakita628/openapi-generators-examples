import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteResourceShareResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteresourceshareResourceShareArnRouter = t.router({
  deleteDeleteresourceshareResourceShareArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceShareArn: Schema.String,
          clientToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteResourceShareResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
