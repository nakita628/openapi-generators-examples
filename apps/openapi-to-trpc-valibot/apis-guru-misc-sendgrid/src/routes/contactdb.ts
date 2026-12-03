import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .output(v.object({ custom_fields: v.array(ContactdbCustomFieldWithIdSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbCustomFields: t.procedure
    .input(
      v.pipe(
        v.partial(v.object({ name: v.string(), type: v.string() })),
        v.metadata({ examples: [{ name: 'pet', type: 'text' }] }),
      ),
    )
    .output(ContactdbCustomFieldWithIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbCustomFieldsCustomFieldId: t.procedure
    .input(v.object({ custom_field_id: v.pipe(v.number(), v.integer()) }))
    .output(ContactdbCustomFieldWithIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbCustomFieldsCustomFieldId: t.procedure
    .input(v.object({ custom_field_id: v.pipe(v.number(), v.integer()) }))
    .output(GlobalErrorResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbLists: t.procedure
    .output(v.object({ lists: v.array(ContactdbListSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbLists: t.procedure
    .input(
      v.pipe(
        v.object({ name: v.string() }),
        v.metadata({ examples: [{ name: 'your list name' }] }),
      ),
    )
    .output(ContactdbListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbLists: t.procedure
    .input(
      v.pipe(v.array(v.pipe(v.number(), v.integer())), v.metadata({ examples: [[1, 2, 3, 4]] })),
    )
    .output(v.nullable(v.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbListsListId: t.procedure
    .input(v.object({ list_id: v.pipe(v.number(), v.integer()) }))
    .output(ContactdbListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbListsListId: t.procedure
    .input(
      v.object({
        list_id: v.string(),
        delete_contacts: v.optional(v.union([v.literal(true), v.literal(false)])),
        body: v.nullable(v.any()),
      }),
    )
    .output(v.nullable(v.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactdbListsListId: t.procedure
    .input(
      v.object({
        list_id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.description('The new name for your list. ')),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the list')),
          name: v.pipe(v.string(), v.description('The new name for the list')),
          recipient_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of recipients on the list'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbListsListIdRecipients: t.procedure
    .input(
      v.object({
        list_id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.partial(v.object({ recipients: v.array(ContactdbRecipientSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbListsListIdRecipients: t.procedure
    .input(
      v.object({
        list_id: v.pipe(v.number(), v.integer()),
        body: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.metadata({ examples: [['recipient_id1', 'recipient_id2']] }),
        ),
      }),
    )
    .output(v.nullable(v.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbListsListIdRecipientsRecipientId: t.procedure
    .input(v.object({ list_id: v.pipe(v.number(), v.integer()), recipient_id: v.string() }))
    .output(v.nullable(v.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbListsListIdRecipientsRecipientId: t.procedure
    .input(
      v.object({
        list_id: v.pipe(v.number(), v.integer()),
        recipient_id: v.pipe(v.number(), v.integer()),
        body: v.nullable(v.any()),
      }),
    )
    .output(v.nullable(v.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipients: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.object({ recipients: v.array(v.object({})) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbRecipients: t.procedure
    .input(
      v.pipe(
        v.array(
          v.object({
            age: v.optional(v.pipe(v.number(), v.integer())),
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('The email address of the recipient.'),
            ),
            first_name: v.optional(
              v.pipe(v.string(), v.description('The first name of the recipient.')),
            ),
            last_name: v.optional(
              v.pipe(v.string(), v.description('The last name of the recipient.')),
            ),
          }),
        ),
        v.metadata({
          examples: [
            [
              { age: 25, email: 'example@example.com', first_name: '', last_name: 'User' },
              { age: 25, email: 'example2@example.com', first_name: 'Example', last_name: 'User' },
            ],
          ],
        }),
      ),
    )
    .output(ContactdbRecipientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbRecipients: t.procedure
    .input(
      v.pipe(v.array(v.string()), v.metadata({ examples: [['recipient_id1', 'recipient_id2']] })),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactdbRecipients: t.procedure
    .input(
      v.pipe(
        v.array(
          v.object({
            email: v.pipe(v.string(), v.email()),
            first_name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The first name of the recipient. This is one of the default custom fields.',
                ),
              ),
            ),
            last_name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The last name of the recipient. This is one of the default custom fields.',
                ),
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [[{ email: 'jones@example.com', first_name: 'Guy', last_name: 'Jones' }]],
        }),
      ),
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
    .input(v.partial(v.object({ '{field_name}': v.string() })))
    .output(v.partial(v.object({ recipients: v.array(ContactdbRecipientSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbRecipientsSearch: t.procedure
    .input(
      v.pipe(
        v.object({
          conditions: v.array(v.any()),
          list_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
        v.metadata({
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
      ),
    )
    .output(
      v.partial(
        v.object({
          recipient_count: v.pipe(v.number(), v.integer()),
          recipients: v.array(
            v.partial(
              v.object({
                created_at: v.pipe(v.number(), v.integer()),
                custom_fields: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      type: v.string(),
                      value: v.union([v.pipe(v.number(), v.integer()), v.string()]),
                    }),
                  ),
                ),
                email: v.string(),
                first_name: v.string(),
                id: v.string(),
                last_clicked: v.pipe(v.number(), v.integer()),
                last_emailed: v.pipe(v.number(), v.integer()),
                last_opened: v.pipe(v.number(), v.integer()),
                updated_at: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsRecipientId: t.procedure
    .input(v.object({ recipient_id: v.string() }))
    .output(ContactdbRecipientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbRecipientsRecipientId: t.procedure
    .input(v.object({ recipient_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsRecipientIdLists: t.procedure
    .input(v.object({ recipient_id: v.string() }))
    .output(v.partial(v.object({ lists: v.array(ContactdbListSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbReservedFields: t.procedure
    .output(
      v.partial(
        v.object({
          reserved_fields: v.array(v.partial(v.object({ name: v.string(), type: v.string() }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbSegments: t.procedure
    .output(v.object({ segments: v.array(ContactdbSegmentsSchema) }))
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
    .input(v.object({ segment_id: v.pipe(v.number(), v.integer()) }))
    .output(ContactdbSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbSegmentsSegmentId: t.procedure
    .input(
      v.object({
        segment_id: v.string(),
        delete_contacts: v.optional(v.boolean()),
        body: v.nullable(v.any()),
      }),
    )
    .output(v.nullable(v.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactdbSegmentsSegmentId: t.procedure
    .input(
      v.object({
        segment_id: v.string(),
        conditions: v.optional(
          v.pipe(
            v.array(ContactdbSegmentsConditionsSchema),
            v.description('The conditions by which this segment should be created.'),
          ),
        ),
        list_id: v.optional(
          v.pipe(
            v.number(),
            v.description('The list ID you would like this segment to be built from.'),
          ),
        ),
        name: v.string(),
      }),
    )
    .output(ContactdbSegmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbSegmentsSegmentIdRecipients: t.procedure
    .input(
      v.object({
        segment_id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.object({ recipients: v.array(ContactdbRecipientSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbStatus: t.procedure
    .output(
      v.partial(
        v.object({
          status: v.array(
            v.object({
              '': v.optional(v.string()),
              id: v.pipe(
                v.optional(v.string(), ''),
                v.description(
                  'Valid values are "worker_delay" and "worker_delay_seconds" (the second value appears only if "worker_delay" has a value of "delayed").',
                ),
              ),
              value: v.pipe(
                v.optional(v.string(), ''),
                v.description(
                  'Valid values for the ID "worker_delay" are "OK" or "Delayed". Valid values for the ID "worker_delay_seconds" is the time of delay to upload.',
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
