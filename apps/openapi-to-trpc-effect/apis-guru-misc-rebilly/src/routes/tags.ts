import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResourceIdSchema, SelfLinkSchema, ServerTimestampSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          filter: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(Schema.toStandardSchemaV1(TagSchema))
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)),
          _links: Schema.optionalKey(
            Schema.Array(Schema.Union([SelfLinkSchema]))
              .check(Schema.isMinLength(1))
              .annotate({ description: 'The links related to resource.', readOnly: true }),
          ),
          createdTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({ description: "The tag's created time." }),
          ),
          id: Schema.optionalKey(
            ResourceIdSchema.annotate({
              description: "The tag's identifier string.",
              readOnly: true,
            }),
          ),
          name: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w\s]+$/),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'The tag is unique name, which is case-insensitive.',
            jsonSchemaExamples: ['New'],
          }),
          updatedTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({ description: "The tag's updated time." }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsTagCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)),
          customerIds: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
            .annotate({ description: 'The list of customer IDs.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)),
          customerIds: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
            .annotate({ description: 'The list of customer IDs.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsTagCustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)),
          customerId: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagCustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)),
          customerId: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
