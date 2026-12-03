import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CustomFieldSchema, PosStringOrNumberSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const customFieldsRouter = t.router({
  postCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idModel: TrelloIDSchema.annotate({
            description:
              'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
          }),
          modelType: Schema.Literal('board').annotate({
            description:
              'The type of model that the Custom Field is being defined on. This should always be `board`.',
          }),
          name: Schema.String.annotate({ description: 'The name of the Custom Field' }),
          type: Schema.Literals(['checkbox', 'list', 'number', 'text', 'date']).annotate({
            description: 'The type of Custom Field to create.',
          }),
          options: Schema.optionalKey(
            Schema.String.annotate({ description: 'If the type is `checkbox` ' }),
          ),
          pos: PosStringOrNumberSchema.annotate({ description: '' }),
          display_cardFront: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Whether this Custom Field should be shown on the front of Cards',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(CustomFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomFieldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the Custom Field' }),
          ),
          pos: Schema.optionalKey(PosStringOrNumberSchema),
          'display/cardFront': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to display this custom field on the front of cards',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomFieldsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsIdOptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomFieldsIdOptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsIdOptionsIdCustomFieldOption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomFieldsIdOptionsIdCustomFieldOption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
