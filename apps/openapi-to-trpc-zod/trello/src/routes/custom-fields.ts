import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CustomFieldSchema, PosStringOrNumberSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const customFieldsRouter = t.router({
  postCustomFields: t.procedure
    .input(
      z.object({
        idModel: TrelloIDSchema.meta({
          description:
            'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
        }),
        modelType: z
          .literal('board')
          .meta({
            description:
              'The type of model that the Custom Field is being defined on. This should always be `board`.',
          }),
        name: z.string().meta({ description: 'The name of the Custom Field' }),
        type: z
          .enum(['checkbox', 'list', 'number', 'text', 'date'])
          .meta({ description: 'The type of Custom Field to create.' }),
        options: z.string().meta({ description: 'If the type is `checkbox` ' }).exactOptional(),
        pos: PosStringOrNumberSchema.meta({ description: '' }),
        display_cardFront: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether this Custom Field should be shown on the front of Cards' })
          .exactOptional(),
      }),
    )
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsId: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(CustomFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomFieldsId: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string().meta({ description: 'The name of the Custom Field' }).exactOptional(),
        pos: PosStringOrNumberSchema.exactOptional(),
        'display/cardFront': z
          .boolean()
          .meta({ description: 'Whether to display this custom field on the front of cards' })
          .exactOptional(),
      }),
    )
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomFieldsId: t.procedure.input(z.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomFieldsIdOptions: t.procedure.input(z.object({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCustomFieldsIdOptions: t.procedure.input(z.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomFieldsIdOptionsIdCustomFieldOption: t.procedure
    .input(z.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomFieldsIdOptionsIdCustomFieldOption: t.procedure
    .input(z.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
