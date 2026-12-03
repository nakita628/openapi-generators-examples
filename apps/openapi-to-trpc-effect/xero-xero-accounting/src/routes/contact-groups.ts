import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ContactGroupSchema,
  ContactGroupsSchema,
  ContactSchema,
  ContactsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const ContactGroupsRouter = t.router({
  getContactGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactGroupsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactGroups: t.procedure
    .input(Schema.toStandardSchemaV1(ContactGroupsSchema))
    .output(Schema.toStandardSchemaV1(ContactGroupsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactGroupsContactGroupID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ContactGroupID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactGroupsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactGroupsContactGroupID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContactGroupID: Schema.String.check(Schema.isUUID()),
          ContactGroups: Schema.optionalKey(Schema.Array(ContactGroupSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactGroupsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactGroupsContactGroupIDContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContactGroupID: Schema.String.check(Schema.isUUID()),
          pagination: Schema.optionalKey(PaginationSchema),
          Warnings: Schema.optionalKey(
            Schema.Array(ValidationErrorSchema).annotate({
              description: 'Displays array of warning messages from the API',
            }),
          ),
          Contacts: Schema.optionalKey(Schema.Array(ContactSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactGroupsContactGroupIDContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ContactGroupID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactGroupsContactGroupIDContactsContactID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContactGroupID: Schema.String.check(Schema.isUUID()),
          ContactID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
