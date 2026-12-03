import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddContactToSegmentResponseSuccessSchema,
  CreateContactImportResponseSuccessSchema,
  CreateContactOptionsSchema,
  CreateContactResponseSuccessSchema,
  GetContactImportResponseSuccessSchema,
  GetContactResponseSuccessSchema,
  GetContactTopicsResponseSuccessSchema,
  ListContactImportsResponseSuccessSchema,
  ListContactSegmentsResponseSuccessSchema,
  ListContactsResponseSuccessSchema,
  RemoveContactFromSegmentResponseSuccessSchema,
  RemoveContactResponseSuccessSchema,
  UpdateContactResponseSuccessSchema,
  UpdateContactTopicsResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListContactsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(CreateContactOptionsSchema)
    .output(CreateContactResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsImports: t.procedure
    .input(
      z.object({
        status: z.enum(['queued', 'in_progress', 'completed', 'failed']).exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListContactImportsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsImports: t.procedure.output(CreateContactImportResponseSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getContactsImportsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(GetContactImportResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetContactResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RemoveContactResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        email: z
          .string()
          .meta({
            description: 'Email address of the contact.',
            examples: ['steve.wozniak@gmail.com'],
          })
          .exactOptional(),
        first_name: z
          .string()
          .meta({ description: 'First name of the contact.', examples: ['Steve'] })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'Last name of the contact.', examples: ['Wozniak'] })
          .exactOptional(),
        unsubscribed: z
          .boolean()
          .meta({
            description:
              "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
            examples: [false],
          })
          .exactOptional(),
        properties: z
          .record(z.string(), z.union([z.string(), z.number(), z.boolean()]).nullable())
          .meta({ description: 'A map of custom property keys and values to update.' })
          .exactOptional(),
      }),
    )
    .output(UpdateContactResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdSegments: t.procedure
    .input(
      z.object({
        contact_id: z.string(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListContactSegmentsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdSegmentsSegmentId: t.procedure
    .input(z.object({ contact_id: z.string(), segment_id: z.string() }))
    .output(AddContactToSegmentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdSegmentsSegmentId: t.procedure
    .input(z.object({ contact_id: z.string(), segment_id: z.string() }))
    .output(RemoveContactFromSegmentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdTopics: t.procedure
    .input(
      z.object({
        contact_id: z.string(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(GetContactTopicsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactsContactIdTopics: t.procedure
    .input(
      z.object({
        contact_id: z.string(),
        topics: z.array(
          z.object({
            id: z.string().meta({ description: 'The ID of the topic.' }).exactOptional(),
            subscription: z
              .enum(['opt_in', 'opt_out'])
              .meta({ description: 'The subscription status (opt_in or opt_out).' })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(UpdateContactTopicsResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
