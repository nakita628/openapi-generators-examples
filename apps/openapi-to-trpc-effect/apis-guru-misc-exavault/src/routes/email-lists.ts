import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EmailListCollectionResponseSchema,
  EmailListResponseSchema,
  EmptyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const emailListsRouter = t.router({
  getEmailLists: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(EmailListCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emails: Schema.Array(Schema.String).annotate({
            description: 'Array of email addresses to include in the email list. ',
            jsonSchemaExamples: [['johns@example.com', 'jdoe@example.com']],
          }),
          name: Schema.String.annotate({
            description: 'Name of the email list. ',
            jsonSchemaExamples: ['My friends list'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailListsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(EmptyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmailListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          emails: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Email addresses that replace existing list.',
              jsonSchemaExamples: [['yuk@example.com', 'jdoe@example.com']],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the email list.',
              jsonSchemaExamples: ['My friends list'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
