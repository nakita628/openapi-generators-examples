import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeContactResponseSchema,
  ReferenceSchema,
  UpdateContactResponseSchema,
} from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContactsInstanceIdContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          ContactId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeContactResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsInstanceIdContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          ContactId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ).annotate({ description: 'The name of the contact.' }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'The description of the contact.' }),
          ),
          References: Schema.optionalKey(
            Schema.Record(Schema.String, ReferenceSchema).annotate({
              description:
                'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateContactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
