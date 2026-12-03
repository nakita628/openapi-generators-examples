import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateContactPropertyOptionsSchema,
  CreateContactPropertyResponseSuccessSchema,
  GetContactPropertyResponseSuccessSchema,
  ListContactPropertiesResponseSuccessSchema,
  RemoveContactPropertyResponseSuccessSchema,
  UpdateContactPropertyResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const contactPropertiesRouter = t.router({
  getContactProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListContactPropertiesResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactProperties: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContactPropertyOptionsSchema))
    .output(Schema.toStandardSchemaV1(CreateContactPropertyResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactPropertiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetContactPropertyResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactPropertiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RemoveContactPropertyResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactPropertiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fallback_value: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Number]).annotate({
              description:
                'The default value to use when the property is not set for a contact. Must match the type of the property.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateContactPropertyResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
