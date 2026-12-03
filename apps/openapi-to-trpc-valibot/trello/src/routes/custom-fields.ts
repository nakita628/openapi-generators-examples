import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomFieldSchema, PosStringOrNumberSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const customFieldsRouter = t.router({
  postCustomFields: t.procedure
    .input(
      v.object({
        idModel: v.pipe(
          TrelloIDSchema,
          v.description(
            'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
          ),
        ),
        modelType: v.pipe(
          v.literal('board'),
          v.description(
            'The type of model that the Custom Field is being defined on. This should always be `board`.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the Custom Field')),
        type: v.pipe(
          v.picklist(['checkbox', 'list', 'number', 'text', 'date']),
          v.description('The type of Custom Field to create.'),
        ),
        options: v.optional(v.pipe(v.string(), v.description('If the type is `checkbox` '))),
        pos: v.pipe(PosStringOrNumberSchema, v.description('')),
        display_cardFront: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether this Custom Field should be shown on the front of Cards'),
        ),
      }),
    )
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsId: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(CustomFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomFieldsId: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.pipe(v.string(), v.description('The name of the Custom Field'))),
        pos: v.optional(PosStringOrNumberSchema),
        'display/cardFront': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to display this custom field on the front of cards'),
          ),
        ),
      }),
    )
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomFieldsId: t.procedure.input(v.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomFieldsIdOptions: t.procedure.input(v.object({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCustomFieldsIdOptions: t.procedure.input(v.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomFieldsIdOptionsIdCustomFieldOption: t.procedure
    .input(v.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomFieldsIdOptionsIdCustomFieldOption: t.procedure
    .input(v.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
