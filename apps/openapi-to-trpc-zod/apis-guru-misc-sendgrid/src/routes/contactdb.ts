import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ContactdbCustomFieldWithIdSchema,
  ContactdbListSchema,
  ContactdbRecipientCountSchema,
  ContactdbRecipientResponseSchema,
  ContactdbRecipientSchema,
  ContactdbSegmentsConditionsSchema,
  ContactdbSegmentsSchema,
  ContactdbSegmentsWithIdSchema,
  GlobalErrorResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const contactdbRouter = t.router({
  getContactdbCustomFields: t.procedure
    .output(z.object({ custom_fields: z.array(ContactdbCustomFieldWithIdSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbCustomFields: t.procedure
    .input(
      z
        .object({ name: z.string().exactOptional(), type: z.string().exactOptional() })
        .meta({ examples: [{ name: 'pet', type: 'text' }] }),
    )
    .output(ContactdbCustomFieldWithIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbCustomFieldsCustomFieldId: t.procedure
    .input(z.object({ custom_field_id: z.int() }))
    .output(ContactdbCustomFieldWithIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbCustomFieldsCustomFieldId: t.procedure
    .input(z.object({ custom_field_id: z.int() }))
    .output(GlobalErrorResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbLists: t.procedure
    .output(z.object({ lists: z.array(ContactdbListSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbLists: t.procedure
    .input(z.object({ name: z.string() }).meta({ examples: [{ name: 'your list name' }] }))
    .output(ContactdbListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbLists: t.procedure
    .input(z.array(z.int()).meta({ examples: [[1, 2, 3, 4]] }))
    .output(z.any().nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbListsListId: t.procedure
    .input(z.object({ list_id: z.int() }))
    .output(ContactdbListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbListsListId: t.procedure
    .input(
      z.object({
        list_id: z.string(),
        delete_contacts: z.union([z.literal(true), z.literal(false)]).exactOptional(),
        body: z.any().nullable(),
      }),
    )
    .output(z.any().nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactdbListsListId: t.procedure
    .input(
      z.object({
        list_id: z.int(),
        name: z.string().meta({ description: 'The new name for your list. ' }),
      }),
    )
    .output(
      z.object({
        id: z.int().meta({ description: 'The ID of the list' }).exactOptional(),
        name: z.string().meta({ description: 'The new name for the list' }).exactOptional(),
        recipient_count: z
          .int()
          .meta({ description: 'The number of recipients on the list' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbListsListIdRecipients: t.procedure
    .input(
      z.object({
        list_id: z.int(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(z.object({ recipients: z.array(ContactdbRecipientSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbListsListIdRecipients: t.procedure
    .input(
      z.object({
        list_id: z.int(),
        body: z.array(z.int()).meta({ examples: [['recipient_id1', 'recipient_id2']] }),
      }),
    )
    .output(z.any().nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbListsListIdRecipientsRecipientId: t.procedure
    .input(z.object({ list_id: z.int(), recipient_id: z.string() }))
    .output(z.any().nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbListsListIdRecipientsRecipientId: t.procedure
    .input(z.object({ list_id: z.int(), recipient_id: z.int(), body: z.any().nullable() }))
    .output(z.any().nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipients: t.procedure
    .input(z.object({ page: z.int().exactOptional(), page_size: z.int().exactOptional() }))
    .output(z.object({ recipients: z.array(z.object({})) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbRecipients: t.procedure
    .input(
      z
        .array(
          z.object({
            age: z.int().exactOptional(),
            email: z.email().meta({ description: 'The email address of the recipient.' }),
            first_name: z
              .string()
              .meta({ description: 'The first name of the recipient.' })
              .exactOptional(),
            last_name: z
              .string()
              .meta({ description: 'The last name of the recipient.' })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [
            [
              { age: 25, email: 'example@example.com', first_name: '', last_name: 'User' },
              { age: 25, email: 'example2@example.com', first_name: 'Example', last_name: 'User' },
            ],
          ],
        }),
    )
    .output(ContactdbRecipientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbRecipients: t.procedure
    .input(z.array(z.string()).meta({ examples: [['recipient_id1', 'recipient_id2']] }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactdbRecipients: t.procedure
    .input(
      z
        .array(
          z.object({
            email: z.email(),
            first_name: z
              .string()
              .meta({
                description:
                  'The first name of the recipient. This is one of the default custom fields.',
              })
              .exactOptional(),
            last_name: z
              .string()
              .meta({
                description:
                  'The last name of the recipient. This is one of the default custom fields.',
              })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [[{ email: 'jones@example.com', first_name: 'Guy', last_name: 'Jones' }]],
        }),
    )
    .output(ContactdbRecipientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsBillableCount: t.procedure
    .output(ContactdbRecipientCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsCount: t.procedure.output(ContactdbRecipientCountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getContactdbRecipientsSearch: t.procedure
    .input(z.object({ '{field_name}': z.string().exactOptional() }))
    .output(z.object({ recipients: z.array(ContactdbRecipientSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbRecipientsSearch: t.procedure
    .input(
      z.object({ conditions: z.array(z.any()), list_id: z.int32() }).meta({
        examples: [
          {
            conditions: [
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
            ],
            list_id: -27497588,
          },
        ],
      }),
    )
    .output(
      z.object({
        recipient_count: z.int().exactOptional(),
        recipients: z
          .array(
            z.object({
              created_at: z.int().exactOptional(),
              custom_fields: z
                .array(
                  z.object({
                    id: z.int().exactOptional(),
                    name: z.string().exactOptional(),
                    type: z.string().exactOptional(),
                    value: z.union([z.int(), z.string()]).exactOptional(),
                  }),
                )
                .exactOptional(),
              email: z.string().exactOptional(),
              first_name: z.string().exactOptional(),
              id: z.string().exactOptional(),
              last_clicked: z.int().exactOptional(),
              last_emailed: z.int().exactOptional(),
              last_opened: z.int().exactOptional(),
              updated_at: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsRecipientId: t.procedure
    .input(z.object({ recipient_id: z.string() }))
    .output(ContactdbRecipientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbRecipientsRecipientId: t.procedure
    .input(z.object({ recipient_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsRecipientIdLists: t.procedure
    .input(z.object({ recipient_id: z.string() }))
    .output(z.object({ lists: z.array(ContactdbListSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbReservedFields: t.procedure
    .output(
      z.object({
        reserved_fields: z
          .array(z.object({ name: z.string().exactOptional(), type: z.string().exactOptional() }))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbSegments: t.procedure
    .output(z.object({ segments: z.array(ContactdbSegmentsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbSegments: t.procedure
    .input(ContactdbSegmentsSchema)
    .output(ContactdbSegmentsWithIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbSegmentsSegmentId: t.procedure
    .input(z.object({ segment_id: z.int() }))
    .output(ContactdbSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbSegmentsSegmentId: t.procedure
    .input(
      z.object({
        segment_id: z.string(),
        delete_contacts: z.boolean().exactOptional(),
        body: z.any().nullable(),
      }),
    )
    .output(z.any().nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactdbSegmentsSegmentId: t.procedure
    .input(
      z.object({
        segment_id: z.string(),
        conditions: z
          .array(ContactdbSegmentsConditionsSchema)
          .meta({ description: 'The conditions by which this segment should be created.' })
          .exactOptional(),
        list_id: z
          .number()
          .meta({ description: 'The list ID you would like this segment to be built from.' })
          .exactOptional(),
        name: z.string(),
      }),
    )
    .output(ContactdbSegmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbSegmentsSegmentIdRecipients: t.procedure
    .input(
      z.object({
        segment_id: z.int(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(z.object({ recipients: z.array(ContactdbRecipientSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbStatus: t.procedure
    .output(
      z.object({
        status: z
          .array(
            z.object({
              '': z.string().exactOptional(),
              id: z
                .string()
                .default('')
                .meta({
                  description:
                    'Valid values are "worker_delay" and "worker_delay_seconds" (the second value appears only if "worker_delay" has a value of "delayed").',
                })
                .exactOptional(),
              value: z
                .string()
                .default('')
                .meta({
                  description:
                    'Valid values for the ID "worker_delay" are "OK" or "Delayed". Valid values for the ID "worker_delay_seconds" is the time of delay to upload.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
