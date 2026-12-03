import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CardSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getListsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        fields: z.string().default('name,closed,idBoard,pos').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().exactOptional(),
        closed: z.boolean().exactOptional(),
        idBoard: TrelloIDSchema.exactOptional(),
        pos: z.xor([z.float32(), z.enum(['top', 'bottom'])]).exactOptional(),
        subscribed: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLists: t.procedure
    .input(
      z.object({
        name: z.string(),
        idBoard: TrelloIDSchema,
        idListSource: TrelloIDSchema.exactOptional(),
        pos: z.xor([z.float32(), z.enum(['top', 'bottom'])]).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdArchiveAllCards: t.procedure.input(z.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postListsIdMoveAllCards: t.procedure
    .input(z.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema, idList: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdClosed: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdIdBoard: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdField: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        field: z.enum(['name', 'pos', 'subscribed']),
        value: z
          .xor([
            z.string().meta({ description: 'The new name for the List' }),
            z.float32().meta({ description: 'The new position for the List' }),
            z.enum(['top', 'bottom']).meta({ description: 'The new position for the List' }),
            z.boolean(),
          ])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdActions: t.procedure
    .input(z.object({ id: z.string(), filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdBoard: t.procedure
    .input(z.object({ id: z.string(), fields: z.string().default('all').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdCards: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(CardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
