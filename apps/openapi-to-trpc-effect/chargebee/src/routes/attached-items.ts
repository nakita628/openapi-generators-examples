import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttachedItemSchema } from '../components'

const t = initTRPC.create()

export const attachedItemsRouter = t.router({
  getAttachedItemsAttachedItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_item_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          'attached-item-id': Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attached_item: AttachedItemSchema.annotate({
            description: 'Resource object representing attached_item\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachedItemsAttachedItemId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'attached-item-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attached_item: AttachedItemSchema.annotate({
            description: 'Resource object representing attached_item\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachedItemsAttachedItemIdDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'attached-item-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attached_item: AttachedItemSchema.annotate({
            description: 'Resource object representing attached_item\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
