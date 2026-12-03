import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ViewSchema } from '../components'

const t = initTRPC.create()

export const viewsRouter = t.router({
  getViewsViewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ view_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteViewsViewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ view_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
