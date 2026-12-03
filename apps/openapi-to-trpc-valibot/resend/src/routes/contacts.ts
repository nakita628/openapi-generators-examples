import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          after: v.string(),
          before: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          status: v.picklist(['queued', 'in_progress', 'completed', 'failed']),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          after: v.string(),
          before: v.string(),
        }),
      ),
    )
    .output(ListContactImportsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsImports: t.procedure.output(CreateContactImportResponseSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getContactsImportsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GetContactImportResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetContactResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RemoveContactResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('Email address of the contact.'),
            v.metadata({ examples: ['steve.wozniak@gmail.com'] }),
          ),
        ),
        first_name: v.optional(
          v.pipe(
            v.string(),
            v.description('First name of the contact.'),
            v.metadata({ examples: ['Steve'] }),
          ),
        ),
        last_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Last name of the contact.'),
            v.metadata({ examples: ['Wozniak'] }),
          ),
        ),
        unsubscribed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), v.nullable(v.union([v.string(), v.number(), v.boolean()]))),
            v.description('A map of custom property keys and values to update.'),
          ),
        ),
      }),
    )
    .output(UpdateContactResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdSegments: t.procedure
    .input(
      v.object({
        contact_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListContactSegmentsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdSegmentsSegmentId: t.procedure
    .input(v.object({ contact_id: v.string(), segment_id: v.string() }))
    .output(AddContactToSegmentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdSegmentsSegmentId: t.procedure
    .input(v.object({ contact_id: v.string(), segment_id: v.string() }))
    .output(RemoveContactFromSegmentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdTopics: t.procedure
    .input(
      v.object({
        contact_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(GetContactTopicsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactsContactIdTopics: t.procedure
    .input(
      v.object({
        contact_id: v.string(),
        topics: v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('The ID of the topic.')),
              subscription: v.pipe(
                v.picklist(['opt_in', 'opt_out']),
                v.description('The subscription status (opt_in or opt_out).'),
              ),
            }),
          ),
        ),
      }),
    )
    .output(UpdateContactTopicsResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
