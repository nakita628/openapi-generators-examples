import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ColorSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const labelsRouter = t.router({
  getLabelsId: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.string(), 'all') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsId: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.string()),
        color: v.optional(ColorSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsId: t.procedure.input(v.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putLabelsIdField: t.procedure
    .input(
      v.object({ id: v.string(), field: v.picklist(['color', 'name']), value: TrelloIDSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLabels: t.procedure
    .input(v.object({ name: v.string(), color: ColorSchema, idBoard: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
