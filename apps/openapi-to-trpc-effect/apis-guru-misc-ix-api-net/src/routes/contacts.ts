import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ContactRequestSchema, ContactSchema } from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          managing_account: Schema.optionalKey(Schema.String),
          consuming_account: Schema.optionalKey(Schema.String),
          external_ref: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ContactSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(Schema.toStandardSchemaV1(ContactRequestSchema))
    .output(Schema.toStandardSchemaV1(ContactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(ContactSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          body: ContactRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(ContactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          consuming_account: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
              jsonSchemaExamples: ['2381982'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 80, {
                  expected: 'a string of at most 80 characters',
                }),
              ),
            ).annotate({
              description: 'The email of the legal company entity.\n',
              jsonSchemaExamples: ['info@moon-peer.net'],
            }),
          ),
          external_ref: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({
              description: 'Reference field, free to use for the API user.',
              jsonSchemaExamples: ['IX:Service:23042'],
            }),
          ),
          managing_account: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
              jsonSchemaExamples: ['238189294'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({
              description: 'A name of a person or an organisation',
              jsonSchemaExamples: ['Some A. Name'],
            }),
          ),
          telephone: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 40, {
                  expected: 'a string of at most 40 characters',
                }),
              ),
            ).annotate({
              description: 'The telephone number in E.164 Phone Number Formatting',
              jsonSchemaExamples: ['+442071838750'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
