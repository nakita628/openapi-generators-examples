import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ColorSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const labelsRouter = t.router({
  getLabelsId: t.procedure
    .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsId: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string().exactOptional(),
        color: ColorSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsId: t.procedure.input(z.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putLabelsIdField: t.procedure
    .input(z.object({ id: z.string(), field: z.enum(['color', 'name']), value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLabels: t.procedure
    .input(z.object({ name: z.string(), color: ColorSchema, idBoard: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
