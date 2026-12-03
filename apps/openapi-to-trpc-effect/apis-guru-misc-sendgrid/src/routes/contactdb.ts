import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_fields: Schema.Array(ContactdbCustomFieldWithIdSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }).annotate({ jsonSchemaExamples: [{ name: 'pet', type: 'text' }] }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactdbCustomFieldWithIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbCustomFieldsCustomFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_field_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactdbCustomFieldWithIdSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbCustomFieldsCustomFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_field_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbLists: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ lists: Schema.Array(ContactdbListSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String }).annotate({
          jsonSchemaExamples: [{ name: 'your list name' }],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactdbListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          jsonSchemaExamples: [[1, 2, 3, 4]],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ list_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(ContactdbListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String,
          delete_contacts: Schema.optionalKey(Schema.Literals([true, false])),
          body: Schema.NullOr(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactdbListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.annotate({ description: 'The new name for your list. ' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the list' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new name for the list' }),
          ),
          recipient_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of recipients on the list',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbListsListIdRecipients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number.check(Schema.isInt()),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ recipients: Schema.optionalKey(Schema.Array(ContactdbRecipientSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbListsListIdRecipients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number.check(Schema.isInt()),
          body: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            jsonSchemaExamples: [['recipient_id1', 'recipient_id2']],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbListsListIdRecipientsRecipientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number.check(Schema.isInt()),
          recipient_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbListsListIdRecipientsRecipientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number.check(Schema.isInt()),
          recipient_id: Schema.Number.check(Schema.isInt()),
          body: Schema.NullOr(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ recipients: Schema.Array(Schema.Struct({})) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbRecipients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            age: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            email: Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'The email address of the recipient.' }),
            first_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The first name of the recipient.' }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The last name of the recipient.' }),
            ),
          }),
        ).annotate({
          jsonSchemaExamples: [
            [
              { age: 25, email: 'example@example.com', first_name: '', last_name: 'User' },
              { age: 25, email: 'example2@example.com', first_name: 'Example', last_name: 'User' },
            ],
          ],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactdbRecipientResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbRecipients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({
          jsonSchemaExamples: [['recipient_id1', 'recipient_id2']],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactdbRecipients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            email: Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
            first_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The first name of the recipient. This is one of the default custom fields.',
              }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The last name of the recipient. This is one of the default custom fields.',
              }),
            ),
          }),
        ).annotate({
          jsonSchemaExamples: [
            [{ email: 'jones@example.com', first_name: 'Guy', last_name: 'Jones' }],
          ],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactdbRecipientResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsBillableCount: t.procedure
    .output(Schema.toStandardSchemaV1(ContactdbRecipientCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsCount: t.procedure
    .output(Schema.toStandardSchemaV1(ContactdbRecipientCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ '{field_name}': Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ recipients: Schema.optionalKey(Schema.Array(ContactdbRecipientSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbRecipientsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conditions: Schema.Array(Schema.Unknown),
          list_id: Schema.Number.check(Schema.isInt32()),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipient_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          recipients: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                custom_fields: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      name: Schema.optionalKey(Schema.String),
                      type: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(
                        Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
                      ),
                    }),
                  ),
                ),
                email: Schema.optionalKey(Schema.String),
                first_name: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                last_clicked: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                last_emailed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                last_opened: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ recipient_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactdbRecipientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbRecipientsRecipientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ recipient_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsRecipientIdLists: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ recipient_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ lists: Schema.optionalKey(Schema.Array(ContactdbListSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbReservedFields: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reserved_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbSegments: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ segments: Schema.Array(ContactdbSegmentsSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbSegments: t.procedure
    .input(Schema.toStandardSchemaV1(ContactdbSegmentsSchema))
    .output(Schema.toStandardSchemaV1(ContactdbSegmentsWithIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbSegmentsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ segment_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(ContactdbSegmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbSegmentsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.String,
          delete_contacts: Schema.optionalKey(Schema.Boolean),
          body: Schema.NullOr(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactdbSegmentsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.String,
          conditions: Schema.optionalKey(
            Schema.Array(ContactdbSegmentsConditionsSchema).annotate({
              description: 'The conditions by which this segment should be created.',
            }),
          ),
          list_id: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The list ID you would like this segment to be built from.',
            }),
          ),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactdbSegmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbSegmentsSegmentIdRecipients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.Number.check(Schema.isInt()),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ recipients: Schema.Array(ContactdbRecipientSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Array(
            Schema.Struct({
              '': Schema.optionalKey(Schema.String),
              id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
                description:
                  'Valid values are "worker_delay" and "worker_delay_seconds" (the second value appears only if "worker_delay" has a value of "delayed").',
              }),
              value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
                description:
                  'Valid values for the ID "worker_delay" are "OK" or "Delayed". Valid values for the ID "worker_delay_seconds" is the time of delay to upload.',
              }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
