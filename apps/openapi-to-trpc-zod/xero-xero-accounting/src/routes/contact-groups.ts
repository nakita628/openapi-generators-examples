import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
    .output(ContactGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactGroups: t.procedure
    .input(ContactGroupsSchema)
    .output(ContactGroupsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactGroupsContactGroupID: t.procedure
    .input(z.object({ ContactGroupID: z.uuid() }))
    .output(ContactGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactGroupsContactGroupID: t.procedure
    .input(
      z.object({
        ContactGroupID: z.uuid(),
        ContactGroups: z.array(ContactGroupSchema).exactOptional(),
      }),
    )
    .output(ContactGroupsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactGroupsContactGroupIDContacts: t.procedure
    .input(
      z.object({
        ContactGroupID: z.uuid(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        Contacts: z.array(ContactSchema).exactOptional(),
      }),
    )
    .output(ContactsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactGroupsContactGroupIDContacts: t.procedure
    .input(z.object({ ContactGroupID: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactGroupsContactGroupIDContactsContactID: t.procedure
    .input(z.object({ ContactGroupID: z.uuid(), ContactID: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
