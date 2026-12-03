import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EditSchema, QueuedResponseSchema, RenderResponseSchema } from '../components'

const t = initTRPC.create()

export const renderRouter = t.router({
  postRender: t.procedure
    .input(Schema.toStandardSchemaV1(EditSchema))
    .output(Schema.toStandardSchemaV1(QueuedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRenderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RenderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
