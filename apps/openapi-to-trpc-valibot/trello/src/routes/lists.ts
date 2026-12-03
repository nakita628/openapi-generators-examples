import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CardSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getListsId: t.procedure
    .input(v.object({ id: v.string(), fields: v.optional(v.string(), 'name,closed,idBoard,pos') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.string()),
        closed: v.optional(v.boolean()),
        idBoard: v.optional(TrelloIDSchema),
        pos: v.optional(
          v.union([
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.picklist(['top', 'bottom']),
          ]),
        ),
        subscribed: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLists: t.procedure
    .input(
      v.object({
        name: v.string(),
        idBoard: TrelloIDSchema,
        idListSource: v.optional(TrelloIDSchema),
        pos: v.optional(
          v.union([
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.picklist(['top', 'bottom']),
          ]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdArchiveAllCards: t.procedure.input(v.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postListsIdMoveAllCards: t.procedure
    .input(v.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema, idList: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdClosed: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: v.optional(TrelloIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdIdBoard: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdField: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        field: v.picklist(['name', 'pos', 'subscribed']),
        value: v.optional(
          v.union([
            v.pipe(v.string(), v.description('The new name for the List')),
            v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('The new position for the List'),
            ),
            v.pipe(v.picklist(['top', 'bottom']), v.description('The new position for the List')),
            v.boolean(),
          ]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdActions: t.procedure
    .input(v.object({ id: v.string(), filter: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdBoard: t.procedure
    .input(v.object({ id: v.string(), fields: v.optional(v.string(), 'all') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdCards: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(CardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
