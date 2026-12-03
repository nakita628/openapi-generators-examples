import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AllSegmentsResponseSchema,
  AutomationsLinkStatsResponseSchema,
  AutomationsResponseSchema,
  ContactDetails2Schema,
  ContactDetails3Schema,
  ContactExportSchema,
  ContactImportSchema,
  ContactRequestSchema,
  CustomFieldDefinitionsResponseSchema,
  FullSegmentSchema,
  ListSchema,
  MetadataSchema,
  ReservedFieldDefinitionsResponseSchema,
  SegmentResponseSchema,
  SegmentSummarySchema,
  SegmentWriteV2Schema,
  SelfmetadataSchema,
  SenderIDSchema,
  SinglesendRequestSchema,
  SinglesendResponseSchema,
  SinglesendResponseShortSchema,
  SinglesendScheduleSchema,
  SinglesendsLinkStatsResponseSchema,
  SinglesendsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const marketingRouter = t.router({
  getMarketingContacts: t.procedure
    .output(
      v.partial(
        v.object({
          _metadata: SelfmetadataSchema,
          contact_count: v.pipe(v.number(), v.integer()),
          result: v.array(ContactDetails3Schema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingContacts: t.procedure
    .input(
      v.object({
        contacts: v.pipe(
          v.pipe(v.array(ContactRequestSchema), v.minLength(1), v.maxLength(30000)),
          v.description(
            'One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below.',
          ),
        ),
        list_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('An array of List ID strings that this contact will be added to.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          job_id: v.pipe(
            v.string(),
            v.description(
              'Indicates that the contacts are queued for processing. Check the job status with the "Import Contacts Status" endpoint.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingContacts: t.procedure
    .input(v.partial(v.object({ delete_all_contacts: v.string(), ids: v.string() })))
    .output(
      v.pipe(
        v.object({ job_id: v.pipe(v.object({}), v.description('The deletion job ID.')) }),
        v.description('The deletion job has been accepted and is being processed.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsBatch: t.procedure
    .input(
      v.pipe(
        v.object({ ids: v.pipe(v.array(v.string()), v.maxLength(100)) }),
        v.description('Array of IDs'),
        v.metadata({ examples: [{ ids: ['1234', '1235'] }] }),
      ),
    )
    .output(v.partial(v.object({ result: v.array(ContactDetails3Schema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsCount: t.procedure
    .output(
      v.object({
        billable_breakdown: v.optional(
          v.pipe(
            v.partial(
              v.object({
                breakdown: v.pipe(
                  v.object({}),
                  v.description(
                    "A map of each subuser's billable contact usage. Each key is the subuser's ID and each value is the usage thus far this month.",
                  ),
                ),
                total: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description("The sum of all the subuser's billable contacts"),
                ),
              }),
            ),
            v.description(
              '`billable_breakdown` will only appear to the parent user in an account with subusers.',
            ),
          ),
        ),
        billable_count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('The count of contacts this month for billing purposes.'),
        ),
        contact_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of contacts.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsExports: t.procedure
    .output(
      v.partial(
        v.object({
          _metadata: v.partial(
            v.object({
              next: v.pipe(v.string(), v.description('Link to next page.')),
              prev: v.string(),
              self: v.pipe(v.string(), v.description('Link to this page.')),
            }),
          ),
          result: v.array(
            v.partial(
              v.object({
                _metadata: v.partial(
                  v.object({ next: v.string(), prev: v.string(), self: v.string() }),
                ),
                completed_at: v.pipe(
                  v.string(),
                  v.description('This ISO8601 timestamp when the export was completed.'),
                ),
                created_at: v.pipe(
                  v.string(),
                  v.description('This ISO8601 timestamp when the export was created.'),
                ),
                expires_at: v.pipe(
                  v.string(),
                  v.description('This ISO8601 timestamp when the export expires.'),
                ),
                export_type: v.pipe(
                  v.string(),
                  v.description(
                    'Allowed types: `contacts_export`, `list_export`, or `segment_export`.',
                  ),
                ),
                id: v.pipe(v.string(), v.description('Export jobs ID.')),
                lists: v.array(v.partial(v.object({ ID: v.string(), Name: v.string() }))),
                segments: v.array(v.partial(v.object({ ID: v.string(), Name: v.string() }))),
                status: v.pipe(
                  v.string(),
                  v.description('Allowed values: `pending`, `ready`, or `failure`.'),
                ),
                urls: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'One or more download URLs for the contact file(s) if the status is `ready`.',
                  ),
                ),
                user_id: v.pipe(v.string(), v.description('User ID.')),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsExports: t.procedure
    .input(
      v.object({
        file_type: v.pipe(
          v.optional(v.picklist(['csv', 'json']), 'csv'),
          v.description('File type for export file. Choose from `json` or `csv`.'),
        ),
        list_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('IDs of the contact lists you want to export.'),
          ),
        ),
        max_file_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 5000),
          v.description(
            'The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export.',
          ),
        ),
        notifications: v.optional(v.partial(v.object({ email: v.boolean() }))),
        segment_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('IDs of the contact segments you want to export.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        _metadata: MetadataSchema,
        id: v.optional(v.pipe(v.string(), v.description('The ID of the export job.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsExportsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ContactExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingContactsImports: t.procedure
    .input(
      v.object({
        field_mappings: v.pipe(
          v.pipe(v.array(v.union([v.string(), v.nullable(v.any())])), v.minLength(1)),
          v.description('Import file header to reserved/custom field mapping.'),
        ),
        file_type: v.pipe(v.literal('csv'), v.description('Upload file type.')),
        list_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('All contacts will be added to each of the specified lists.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          job_id: v.pipe(v.string(), v.description('The ID of the import job.')),
          upload_headers: v.pipe(
            v.array(v.object({ header: v.string(), value: v.string() })),
            v.description('A list of headers that must be included in PUT request.'),
          ),
          upload_uri: v.pipe(v.string(), v.description('The URI to PUT the upload file to.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsImportsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ContactImportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsSearch: t.procedure
    .input(
      v.pipe(
        v.object({ query: v.string() }),
        v.metadata({
          examples: [
            {
              query:
                "email LIKE 'ENTER_COMPLETE_OR_PARTIAL_EMAIL_ADDRESS_HERE%' AND CONTAINS(list_ids, 'YOUR_LIST_IDs')",
            },
          ],
        }),
      ),
    )
    .output(
      v.object({
        _metadata: v.optional(SelfmetadataSchema),
        contact_count: v.pipe(v.number(), v.description('The total number of contacts matched.')),
        result: v.optional(v.array(ContactDetails3Schema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsSearchEmails: t.procedure
    .input(
      v.pipe(
        v.object({
          emails: v.pipe(
            v.array(v.pipe(v.string(), v.maxCodePoints(100))),
            v.description(
              'One or more primary emails and/or alternate emails to search through your contacts for.',
            ),
          ),
        }),
        v.description(''),
        v.metadata({
          examples: [
            { emails: ['jane_doe@example.com', 'john_doe@example.com', 'joann_doe@example.com'] },
          ],
        }),
      ),
    )
    .output(v.partial(v.object({ result: v.partial(v.strictObject({})) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ContactDetails3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingFieldDefinitions: t.procedure
    .output(
      v.pipe(
        v.looseObject({
          _metadata: v.optional(MetadataSchema),
          custom_fields: v.array(CustomFieldDefinitionsResponseSchema),
          reserved_fields: ReservedFieldDefinitionsResponseSchema,
        }),
        v.check((input) => Object.keys(input).length >= 0),
        v.check((input) => Object.keys(input).length <= 120),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingFieldDefinitions: t.procedure
    .input(
      v.pipe(
        v.object({
          field_type: v.picklist(['Text', 'Number', 'Date']),
          name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        }),
        v.metadata({ examples: [{ field_type: 'Text', name: 'custom_field_name' }] }),
      ),
    )
    .output(
      v.intersect([
        CustomFieldDefinitionsResponseSchema,
        v.partial(v.object({ _metadata: MetadataSchema })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingFieldDefinitionsCustomFieldId: t.procedure
    .input(v.object({ custom_field_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingFieldDefinitionsCustomFieldId: t.procedure
    .input(
      v.object({
        custom_field_id: v.string(),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    )
    .output(
      v.intersect([
        CustomFieldDefinitionsResponseSchema,
        v.partial(v.object({ _metadata: MetadataSchema })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingLists: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(1000)), 100),
        page_token: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ _metadata: MetadataSchema, result: v.array(ListSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingLists: t.procedure
    .input(
      v.pipe(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('Your name for your list'),
          ),
        }),
        v.metadata({ examples: [{ name: 'list-name' }] }),
      ),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingListsId: t.procedure
    .input(v.object({ id: v.string(), contact_sample: v.optional(v.boolean(), false) }))
    .output(
      v.intersect([ListSchema, v.partial(v.object({ contact_sample: ContactDetails2Schema }))]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingListsId: t.procedure
    .input(v.object({ id: v.string(), delete_contacts: v.optional(v.boolean(), false) }))
    .output(
      v.pipe(
        v.partial(
          v.object({ job_id: v.pipe(v.string(), v.description('job_id of the async job')) }),
        ),
        v.description('The delete has been accepted and is processing.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingListsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Your name for your list.'))),
      }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingListsIdContacts: t.procedure
    .input(v.object({ id: v.string(), contact_ids: v.pipe(v.string(), v.minCodePoints(1)) }))
    .output(
      v.pipe(
        v.partial(
          v.object({ job_id: v.pipe(v.string(), v.description('job_id of the async job')) }),
        ),
        v.description('The removal is accepted and processing.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingListsIdContactsCount: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          billable_count: v.pipe(v.number(), v.integer()),
          contact_count: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegments: t.procedure
    .input(
      v.object({
        parent_list_ids: v.optional(v.string()),
        no_parent_list_id: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        results: v.pipe(
          v.array(SegmentSummarySchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSegments: t.procedure
    .input(
      v.intersect([
        SegmentWriteV2Schema,
        v.partial(
          v.object({
            parent_list_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.codePoints(36),
              ),
              v.description(
                'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
              ),
            ),
          }),
        ),
      ]),
    )
    .output(FullSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegments20: t.procedure
    .input(
      v.object({
        parent_list_ids: v.optional(v.string()),
        no_parent_list_id: v.optional(v.boolean(), false),
      }),
    )
    .output(AllSegmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSegments20: t.procedure
    .input(SegmentWriteV2Schema)
    .output(SegmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegments20SegmentId: t.procedure
    .input(v.object({ segment_id: v.string(), contacts_sample: v.optional(v.boolean()) }))
    .output(SegmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSegments20SegmentId: t.procedure
    .input(v.object({ segment_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingSegments20SegmentId: t.procedure
    .input(
      v.object({
        segment_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('Name of the segment.'),
          ),
        ),
        query_dsl: v.optional(
          v.pipe(
            v.string(),
            v.description('SQL query which will filter contacts based on the conditions provided'),
          ),
        ),
      }),
    )
    .output(SegmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSegmentsDelete: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            ids: v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              ids: [
                'a14dcc63-d651-4c57-9826-4a3705f5c78d',
                'f3de551e-dc5c-4d42-bd08-c7f87f87f0e8',
                '1b8107b5-adf4-401c-8865-fa84ba178fb9',
                'd7900715-c904-4728-acff-9ab79627579e',
                '16641f5b-cfa3-41b9-9626-244488ee85b1',
              ],
            },
          ],
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          errors: v.array(
            v.partial(
              v.object({
                error: v.pipe(
                  v.string(),
                  v.description(
                    'error message that indicates why segment cannot be deleted ("in-use", "segment not found", "invalid uuid")',
                  ),
                ),
                id: v.pipe(v.string(), v.description('Segment ID')),
                resources: v.pipe(
                  v.partial(
                    v.object({
                      ids: v.pipe(v.array(v.string()), v.description('the resource ids')),
                      type: v.pipe(
                        v.string(),
                        v.description('the type of resource in use (e.g., "automation")'),
                      ),
                    }),
                  ),
                  v.description('resources in which segment is being used'),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegmentsSegmentId: t.procedure
    .input(
      v.object({
        segment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.codePoints(36),
        ),
        query_json: v.optional(v.boolean()),
      }),
    )
    .output(FullSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSegmentsSegmentId: t.procedure
    .input(
      v.object({
        segment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.codePoints(36),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingSegmentsSegmentId: t.procedure
    .input(
      v.object({
        segment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.codePoints(36),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('Name of the segment.'),
        ),
        parent_list_ids: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
            ),
          ),
        ),
        query_dsl: v.pipe(
          v.string(),
          v.description('SQL query which will filter contacts based on the conditions provided'),
        ),
      }),
    )
    .output(FullSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSenders: t.procedure
    .input(
      v.pipe(
        v.object({
          address: v.pipe(
            v.string(),
            v.description('The physical address of the sender identity.'),
          ),
          address_2: v.optional(
            v.pipe(v.string(), v.description('Additional sender identity address information.')),
          ),
          city: v.pipe(v.string(), v.description('The city of the sender identity.')),
          country: v.pipe(v.string(), v.description('The country of the sender identity.')),
          from: v.object({
            email: v.pipe(
              v.string(),
              v.description(
                'This is where the email will appear to originate from for your recipient',
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'This is the name appended to the from email field. IE - Your name or company name.',
              ),
            ),
          }),
          nickname: v.pipe(
            v.string(),
            v.description('A nickname for the sender identity. Not used for sending.'),
          ),
          reply_to: v.optional(
            v.object({
              email: v.pipe(
                v.string(),
                v.description('This is the email that your recipient will reply to.'),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'This is the name appended to the reply to email field. IE - Your name or company name.',
                  ),
                ),
              ),
            }),
          ),
          state: v.optional(v.pipe(v.string(), v.description('The state of the sender identity.'))),
          zip: v.optional(v.pipe(v.string(), v.description('The zipcode of the sender identity.'))),
        }),
        v.metadata({
          examples: [
            {
              address: '1234 Fake St.',
              address_2: '',
              city: 'San Francisco',
              country: 'United States',
              from: { email: 'orders@example.com', name: 'Example Orders' },
              nickname: 'Example Orders',
              reply_to: { email: 'support@example.com', name: 'Example Support' },
              state: 'CA',
              zip: '94105',
            },
          ],
        }),
      ),
    )
    .output(SenderIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSinglesends: t.procedure
    .input(
      v.partial(v.object({ page_size: v.pipe(v.number(), v.integer()), page_token: v.string() })),
    )
    .output(
      v.partial(
        v.object({ _metadata: MetadataSchema, result: v.array(SinglesendResponseShortSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSinglesends: t.procedure
    .input(SinglesendRequestSchema)
    .output(SinglesendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSinglesends: t.procedure
    .input(
      v.partial(v.object({ ids: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50)) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSinglesendsCategories: t.procedure
    .output(
      v.partial(
        v.object({
          categories: v.pipe(
            v.pipe(
              v.array(v.string()),
              v.maxLength(1000),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'list of latest one thousand unique categories associated with all Single Sends in ascending order',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSinglesendsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          page_size: v.pipe(v.number(), v.integer()),
          page_token: v.string(),
          categories: v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'categories to associate with this Single Send, match any single send that has at least one of the categories',
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('leading and trailing wildcard search on name of the Single Send'),
          ),
          status: v.pipe(
            v.pipe(
              v.array(v.picklist(['draft', 'scheduled', 'triggered'])),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('current status of the Single Send'),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({ _metadata: MetadataSchema, result: v.array(SinglesendResponseShortSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSinglesendsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SinglesendResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSinglesendsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description(
              "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
            ),
          ),
        ),
      }),
    )
    .output(SinglesendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSinglesendsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMarketingSinglesendsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        categories: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.maxLength(10),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The categories to associate with this Single Send.'),
          ),
        ),
        email_config: v.optional(
          v.object({
            custom_unsubscribe_url: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description(
                  'The URL allowing recipients to unsubscribe — you must provide this or the `suppression_group_id`.',
                ),
              ),
            ),
            design_id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A `design_id` can be used in place of `html_content`, `plain_content`, and/or `subject`. You can retrieve a design\'s ID from the ["List Designs" endpoint](https://sendgrid.api-docs.io/v3.0/designs-api/list-designs) or by pulling it from the design\'s detail page URL in the Marketing Campaigns App.',
                ),
              ),
            ),
            editor: v.pipe(
              v.optional(v.picklist(['code', 'design']), 'code'),
              v.description(
                'The editor — `"design"` or `"code"` — used to modify the Single Send\'s design in the Marketing Campaigns App.',
              ),
            ),
            generate_plain_content: v.pipe(
              v.optional(v.boolean(), true),
              v.description(
                'If set to `true`, `plain_content` is always generated from `html_content`. If set to false, `plain_content` is not altered.',
              ),
            ),
            html_content: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The HTML content of the Single Send. Do not include this field when using a `design_id`.',
                ),
              ),
            ),
            ip_pool: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The name of the IP Pool from which the Single Send emails are sent.',
                ),
              ),
            ),
            plain_content: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The plain text content of the Single Send. Do not include this field when using a `design_id`.',
                ),
              ),
            ),
            sender_id: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'The ID of the verified Sender. You can retrieve a verified Sender\'s ID from the ["Get Verified Senders" endpoint](https://sendgrid.api-docs.io/v3.0/sender-verification/get-verified-senders) or by pulling it from the Sender\'s detail page URL in the SendGrid App.',
                ),
              ),
            ),
            subject: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The subject line of the Single Send. Do not include this field when using a `design_id`.',
                ),
              ),
            ),
            suppression_group_id: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'The ID of the Suppression Group to allow recipients to unsubscribe — you must provide this or the `custom_unsubscribe_url`.',
                ),
              ),
            ),
          }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The name of the Single Send.'),
        ),
        send_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The ISO 8601 time at which to send the Single Send — this must be set for a future time.',
            ),
          ),
        ),
        send_to: v.optional(
          v.object({
            all: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Set to `true` to send to All Contacts. If set to `false`, at least one `list_ids` or `segment_ids` value must be provided before the Single Send is scheduled to be sent to recipients.',
              ),
            ),
            list_ids: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description('The recipient List IDs that will receive the Single Send.'),
              ),
            ),
            segment_ids: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description('The recipient Segment IDs that will receive the Single Send.'),
              ),
            ),
          }),
        ),
      }),
    )
    .output(SinglesendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingSinglesendsIdSchedule: t.procedure
    .input(
      v.object({
        id: v.string(),
        send_at: v.pipe(
          v.literal('now'),
          v.description(
            'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          send_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(''),
          ),
          status: v.literal('scheduled'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSinglesendsIdSchedule: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SinglesendScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomations: t.procedure
    .input(
      v.object({
        automation_ids: v.optional(v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(25))),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
        page_token: v.optional(v.string()),
      }),
    )
    .output(AutomationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomationsExport: t.procedure
    .input(
      v.object({
        ids: v.optional(v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50))),
        timezone: v.optional(v.string(), 'UTC'),
      }),
    )
    .output(v.pipe(v.string(), v.description('CSV data')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomationsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        group_by: v.optional(v.array(v.literal('step_id'))),
        step_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        aggregated_by: v.optional(v.picklist(['day', 'total']), 'total'),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          '',
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          '',
        ),
        timezone: v.optional(v.string(), 'UTC'),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
        page_token: v.optional(v.string()),
      }),
    )
    .output(AutomationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomationsIdLinks: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        group_by: v.optional(v.array(v.literal('step_id'))),
        step_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
        page_token: v.optional(v.string()),
      }),
    )
    .output(AutomationsLinkStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesends: t.procedure
    .input(
      v.object({
        singlesend_ids: v.optional(v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(25))),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
        page_token: v.optional(v.string()),
      }),
    )
    .output(SinglesendsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesendsExport: t.procedure
    .input(
      v.object({
        ids: v.optional(v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50))),
        timezone: v.optional(v.string(), 'UTC'),
      }),
    )
    .output(v.pipe(v.string(), v.description('CSV data')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesendsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        aggregated_by: v.optional(v.picklist(['day', 'total']), 'total'),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          '',
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          '',
        ),
        timezone: v.optional(v.string(), 'UTC'),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
        page_token: v.optional(v.string()),
        group_by: v.optional(v.array(v.picklist(['ab_variation', 'ab_phase']))),
      }),
    )
    .output(SinglesendsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesendsIdLinks: t.procedure
    .input(
      v.object({
        id: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
        page_token: v.optional(v.string()),
        group_by: v.optional(v.array(v.picklist(['ab_variation', 'ab_phase']))),
        ab_variation_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ab_phase_id: v.optional(v.picklist(['test', 'send'])),
      }),
    )
    .output(SinglesendsLinkStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingTestSendEmail: t.procedure
    .input(
      v.pipe(
        v.object({
          custom_unsubscribe_url: v.optional(
            v.pipe(v.string(), v.description('A custom unsubscribe URL.')),
          ),
          emails: v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.email())),
              v.minLength(1),
              v.maxLength(10),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('An array of email addresses you want to send the test message to.'),
          ),
          from_address: v.optional(
            v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('You can either specify this address or specify a verified sender ID.'),
            ),
          ),
          sender_id: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email.',
              ),
            ),
          ),
          suppression_group_id: v.optional(v.pipe(v.number(), v.integer())),
          template_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used.',
            ),
          ),
          version_id_override: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                ' You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used.',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              custom_unsubscribe_url: 'https://example.com/unsubscribe',
              emails: ['janedoe@example.com', 'tiramisu@example.com', 'bundt@example.com'],
              sender_id: 6060664,
              suppression_group_id: 21865513,
              template_id: 'f8f77db8-b9fa-4b3c-9ee8-de3d582016b8',
              version_id_override: '7734f757-8eb8-4d22-b7f0-779a72f32986',
            },
          ],
        }),
      ),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
