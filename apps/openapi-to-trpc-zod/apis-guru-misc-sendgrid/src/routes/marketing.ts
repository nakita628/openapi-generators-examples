import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        _metadata: SelfmetadataSchema.exactOptional(),
        contact_count: z.int().exactOptional(),
        result: z.array(ContactDetails3Schema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingContacts: t.procedure
    .input(
      z.object({
        contacts: z
          .array(ContactRequestSchema)
          .min(1)
          .max(30000)
          .meta({
            description:
              'One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below.',
          }),
        list_ids: z
          .array(z.uuid())
          .meta({ description: 'An array of List ID strings that this contact will be added to.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        job_id: z
          .string()
          .meta({
            description:
              'Indicates that the contacts are queued for processing. Check the job status with the "Import Contacts Status" endpoint.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingContacts: t.procedure
    .input(
      z.object({
        delete_all_contacts: z.string().exactOptional(),
        ids: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({ job_id: z.object({}).meta({ description: 'The deletion job ID.' }) })
        .meta({ description: 'The deletion job has been accepted and is being processed.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsBatch: t.procedure
    .input(
      z
        .object({ ids: z.array(z.string()).max(100) })
        .meta({ description: 'Array of IDs', examples: [{ ids: ['1234', '1235'] }] }),
    )
    .output(z.object({ result: z.array(ContactDetails3Schema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsCount: t.procedure
    .output(
      z.object({
        billable_breakdown: z
          .object({
            breakdown: z
              .object({})
              .meta({
                description:
                  "A map of each subuser's billable contact usage. Each key is the subuser's ID and each value is the usage thus far this month.",
              })
              .exactOptional(),
            total: z
              .int()
              .meta({ description: "The sum of all the subuser's billable contacts" })
              .exactOptional(),
          })
          .meta({
            description:
              '`billable_breakdown` will only appear to the parent user in an account with subusers.',
          })
          .exactOptional(),
        billable_count: z
          .int()
          .min(0)
          .default(0)
          .meta({ description: 'The count of contacts this month for billing purposes.' })
          .exactOptional(),
        contact_count: z.int().meta({ description: 'The total number of contacts.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsExports: t.procedure
    .output(
      z.object({
        _metadata: z
          .object({
            next: z.string().meta({ description: 'Link to next page.' }).exactOptional(),
            prev: z.string().exactOptional(),
            self: z.string().meta({ description: 'Link to this page.' }).exactOptional(),
          })
          .exactOptional(),
        result: z
          .array(
            z.object({
              _metadata: z
                .object({
                  next: z.string().exactOptional(),
                  prev: z.string().exactOptional(),
                  self: z.string().exactOptional(),
                })
                .exactOptional(),
              completed_at: z
                .string()
                .meta({ description: 'This ISO8601 timestamp when the export was completed.' })
                .exactOptional(),
              created_at: z
                .string()
                .meta({ description: 'This ISO8601 timestamp when the export was created.' })
                .exactOptional(),
              expires_at: z
                .string()
                .meta({ description: 'This ISO8601 timestamp when the export expires.' })
                .exactOptional(),
              export_type: z
                .string()
                .meta({
                  description:
                    'Allowed types: `contacts_export`, `list_export`, or `segment_export`.',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'Export jobs ID.' }).exactOptional(),
              lists: z
                .array(
                  z.object({ ID: z.string().exactOptional(), Name: z.string().exactOptional() }),
                )
                .exactOptional(),
              segments: z
                .array(
                  z.object({ ID: z.string().exactOptional(), Name: z.string().exactOptional() }),
                )
                .exactOptional(),
              status: z
                .string()
                .meta({ description: 'Allowed values: `pending`, `ready`, or `failure`.' })
                .exactOptional(),
              urls: z
                .array(z.string())
                .meta({
                  description:
                    'One or more download URLs for the contact file(s) if the status is `ready`.',
                })
                .exactOptional(),
              user_id: z.string().meta({ description: 'User ID.' }).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsExports: t.procedure
    .input(
      z.object({
        file_type: z
          .enum(['csv', 'json'])
          .default('csv')
          .meta({ description: 'File type for export file. Choose from `json` or `csv`.' })
          .exactOptional(),
        list_ids: z
          .array(z.uuid())
          .meta({ description: 'IDs of the contact lists you want to export.' })
          .exactOptional(),
        max_file_size: z
          .int()
          .default(5000)
          .meta({
            description:
              'The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export.',
          })
          .exactOptional(),
        notifications: z.object({ email: z.boolean().exactOptional() }).exactOptional(),
        segment_ids: z
          .array(z.string())
          .meta({ description: 'IDs of the contact segments you want to export.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: MetadataSchema,
        id: z.string().meta({ description: 'The ID of the export job.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsExportsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ContactExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingContactsImports: t.procedure
    .input(
      z.object({
        field_mappings: z
          .array(z.union([z.string(), z.any().nullable()]))
          .min(1)
          .meta({ description: 'Import file header to reserved/custom field mapping.' }),
        file_type: z.literal('csv').meta({ description: 'Upload file type.' }),
        list_ids: z
          .array(z.string())
          .meta({ description: 'All contacts will be added to each of the specified lists.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        job_id: z.string().meta({ description: 'The ID of the import job.' }).exactOptional(),
        upload_headers: z
          .array(z.object({ header: z.string(), value: z.string() }))
          .meta({ description: 'A list of headers that must be included in PUT request.' })
          .exactOptional(),
        upload_uri: z
          .string()
          .meta({ description: 'The URI to PUT the upload file to.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsImportsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ContactImportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsSearch: t.procedure
    .input(
      z
        .object({ query: z.string() })
        .meta({
          examples: [
            {
              query:
                "email LIKE 'ENTER_COMPLETE_OR_PARTIAL_EMAIL_ADDRESS_HERE%' AND CONTAINS(list_ids, 'YOUR_LIST_IDs')",
            },
          ],
        }),
    )
    .output(
      z.object({
        _metadata: SelfmetadataSchema.exactOptional(),
        contact_count: z.number().meta({ description: 'The total number of contacts matched.' }),
        result: z.array(ContactDetails3Schema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsSearchEmails: t.procedure
    .input(
      z
        .object({
          emails: z
            .array(z.string().max(100))
            .meta({
              description:
                'One or more primary emails and/or alternate emails to search through your contacts for.',
            }),
        })
        .meta({
          description: '',
          examples: [
            { emails: ['jane_doe@example.com', 'john_doe@example.com', 'joann_doe@example.com'] },
          ],
        }),
    )
    .output(z.object({ result: z.strictObject({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ContactDetails3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingFieldDefinitions: t.procedure
    .output(
      z
        .looseObject({
          _metadata: MetadataSchema.exactOptional(),
          custom_fields: z.array(CustomFieldDefinitionsResponseSchema),
          reserved_fields: ReservedFieldDefinitionsResponseSchema,
        })
        .refine((val) => Object.keys(val).length >= 0)
        .refine((val) => Object.keys(val).length <= 120),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingFieldDefinitions: t.procedure
    .input(
      z
        .object({
          field_type: z.enum(['Text', 'Number', 'Date']),
          name: z.string().min(1).max(100),
        })
        .meta({ examples: [{ field_type: 'Text', name: 'custom_field_name' }] }),
    )
    .output(
      z.intersection(
        CustomFieldDefinitionsResponseSchema,
        z.object({ _metadata: MetadataSchema.exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingFieldDefinitionsCustomFieldId: t.procedure
    .input(z.object({ custom_field_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingFieldDefinitionsCustomFieldId: t.procedure
    .input(z.object({ custom_field_id: z.string(), name: z.string().min(1).max(100) }))
    .output(
      z.intersection(
        CustomFieldDefinitionsResponseSchema,
        z.object({ _metadata: MetadataSchema.exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingLists: t.procedure
    .input(
      z.object({
        page_size: z.number().min(1).max(1000).default(100).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: MetadataSchema.exactOptional(),
        result: z.array(ListSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingLists: t.procedure
    .input(
      z
        .object({
          name: z.string().min(1).max(100).meta({ description: 'Your name for your list' }),
        })
        .meta({ examples: [{ name: 'list-name' }] }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingListsId: t.procedure
    .input(z.object({ id: z.string(), contact_sample: z.boolean().default(false).exactOptional() }))
    .output(
      z.intersection(
        ListSchema,
        z.object({ contact_sample: ContactDetails2Schema.exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingListsId: t.procedure
    .input(
      z.object({ id: z.string(), delete_contacts: z.boolean().default(false).exactOptional() }),
    )
    .output(
      z
        .object({
          job_id: z.string().meta({ description: 'job_id of the async job' }).exactOptional(),
        })
        .meta({ description: 'The delete has been accepted and is processing.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingListsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().meta({ description: 'Your name for your list.' }).exactOptional(),
      }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingListsIdContacts: t.procedure
    .input(z.object({ id: z.string(), contact_ids: z.string().min(1) }))
    .output(
      z
        .object({
          job_id: z.string().meta({ description: 'job_id of the async job' }).exactOptional(),
        })
        .meta({ description: 'The removal is accepted and processing.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingListsIdContactsCount: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({ billable_count: z.int().exactOptional(), contact_count: z.int().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegments: t.procedure
    .input(
      z.object({
        parent_list_ids: z.string().exactOptional(),
        no_parent_list_id: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(SegmentSummarySchema)
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSegments: t.procedure
    .input(
      z.intersection(
        SegmentWriteV2Schema,
        z.object({
          parent_list_id: z
            .uuid()
            .length(36)
            .meta({
              description:
                'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(FullSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegments20: t.procedure
    .input(
      z.object({
        parent_list_ids: z.string().exactOptional(),
        no_parent_list_id: z.boolean().default(false).exactOptional(),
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
    .input(z.object({ segment_id: z.string(), contacts_sample: z.boolean().exactOptional() }))
    .output(SegmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSegments20SegmentId: t.procedure
    .input(z.object({ segment_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingSegments20SegmentId: t.procedure
    .input(
      z.object({
        segment_id: z.string(),
        name: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'Name of the segment.' })
          .exactOptional(),
        query_dsl: z
          .string()
          .meta({
            description: 'SQL query which will filter contacts based on the conditions provided',
          })
          .exactOptional(),
      }),
    )
    .output(SegmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSegmentsDelete: t.procedure
    .input(
      z
        .object({ ids: z.array(z.uuid()).exactOptional() })
        .meta({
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
    )
    .output(
      z.object({
        errors: z
          .array(
            z.object({
              error: z
                .string()
                .meta({
                  description:
                    'error message that indicates why segment cannot be deleted ("in-use", "segment not found", "invalid uuid")',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'Segment ID' }).exactOptional(),
              resources: z
                .object({
                  ids: z
                    .array(z.string())
                    .meta({ description: 'the resource ids' })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ description: 'the type of resource in use (e.g., "automation")' })
                    .exactOptional(),
                })
                .meta({ description: 'resources in which segment is being used' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegmentsSegmentId: t.procedure
    .input(z.object({ segment_id: z.uuid().length(36), query_json: z.boolean().exactOptional() }))
    .output(FullSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSegmentsSegmentId: t.procedure
    .input(z.object({ segment_id: z.uuid().length(36) }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingSegmentsSegmentId: t.procedure
    .input(
      z.object({
        segment_id: z.uuid().length(36),
        name: z.string().min(1).max(100).meta({ description: 'Name of the segment.' }),
        parent_list_ids: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
          })
          .exactOptional(),
        query_dsl: z
          .string()
          .meta({
            description: 'SQL query which will filter contacts based on the conditions provided',
          }),
      }),
    )
    .output(FullSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSenders: t.procedure
    .input(
      z
        .object({
          address: z.string().meta({ description: 'The physical address of the sender identity.' }),
          address_2: z
            .string()
            .meta({ description: 'Additional sender identity address information.' })
            .exactOptional(),
          city: z.string().meta({ description: 'The city of the sender identity.' }),
          country: z.string().meta({ description: 'The country of the sender identity.' }),
          from: z.object({
            email: z
              .string()
              .meta({
                description:
                  'This is where the email will appear to originate from for your recipient',
              }),
            name: z
              .string()
              .meta({
                description:
                  'This is the name appended to the from email field. IE - Your name or company name.',
              }),
          }),
          nickname: z
            .string()
            .meta({ description: 'A nickname for the sender identity. Not used for sending.' }),
          reply_to: z
            .object({
              email: z
                .string()
                .meta({ description: 'This is the email that your recipient will reply to.' }),
              name: z
                .string()
                .meta({
                  description:
                    'This is the name appended to the reply to email field. IE - Your name or company name.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          state: z
            .string()
            .meta({ description: 'The state of the sender identity.' })
            .exactOptional(),
          zip: z
            .string()
            .meta({ description: 'The zipcode of the sender identity.' })
            .exactOptional(),
        })
        .meta({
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
    )
    .output(SenderIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSinglesends: t.procedure
    .input(z.object({ page_size: z.int().exactOptional(), page_token: z.string().exactOptional() }))
    .output(
      z.object({
        _metadata: MetadataSchema.exactOptional(),
        result: z.array(SinglesendResponseShortSchema).exactOptional(),
      }),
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
    .input(z.object({ ids: z.array(z.string()).min(1).max(50).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSinglesendsCategories: t.procedure
    .output(
      z.object({
        categories: z
          .array(z.string())
          .max(1000)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'list of latest one thousand unique categories associated with all Single Sends in ascending order',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSinglesendsSearch: t.procedure
    .input(
      z.object({
        page_size: z.int().exactOptional(),
        page_token: z.string().exactOptional(),
        categories: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'categories to associate with this Single Send, match any single send that has at least one of the categories',
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'leading and trailing wildcard search on name of the Single Send' })
          .exactOptional(),
        status: z
          .array(z.enum(['draft', 'scheduled', 'triggered']))
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'current status of the Single Send' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: MetadataSchema.exactOptional(),
        result: z.array(SinglesendResponseShortSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSinglesendsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SinglesendResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSinglesendsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
          })
          .exactOptional(),
      }),
    )
    .output(SinglesendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSinglesendsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMarketingSinglesendsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        categories: z
          .array(z.string())
          .max(10)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The categories to associate with this Single Send.' })
          .exactOptional(),
        email_config: z
          .object({
            custom_unsubscribe_url: z
              .url()
              .nullable()
              .meta({
                description:
                  'The URL allowing recipients to unsubscribe — you must provide this or the `suppression_group_id`.',
              })
              .exactOptional(),
            design_id: z
              .string()
              .meta({
                description:
                  'A `design_id` can be used in place of `html_content`, `plain_content`, and/or `subject`. You can retrieve a design\'s ID from the ["List Designs" endpoint](https://sendgrid.api-docs.io/v3.0/designs-api/list-designs) or by pulling it from the design\'s detail page URL in the Marketing Campaigns App.',
              })
              .exactOptional(),
            editor: z
              .enum(['code', 'design'])
              .default('code')
              .meta({
                description:
                  'The editor — `"design"` or `"code"` — used to modify the Single Send\'s design in the Marketing Campaigns App.',
              })
              .exactOptional(),
            generate_plain_content: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'If set to `true`, `plain_content` is always generated from `html_content`. If set to false, `plain_content` is not altered.',
              })
              .exactOptional(),
            html_content: z
              .string()
              .meta({
                description:
                  'The HTML content of the Single Send. Do not include this field when using a `design_id`.',
              })
              .exactOptional(),
            ip_pool: z
              .string()
              .nullable()
              .meta({
                description: 'The name of the IP Pool from which the Single Send emails are sent.',
              })
              .exactOptional(),
            plain_content: z
              .string()
              .meta({
                description:
                  'The plain text content of the Single Send. Do not include this field when using a `design_id`.',
              })
              .exactOptional(),
            sender_id: z
              .int()
              .nullable()
              .meta({
                description:
                  'The ID of the verified Sender. You can retrieve a verified Sender\'s ID from the ["Get Verified Senders" endpoint](https://sendgrid.api-docs.io/v3.0/sender-verification/get-verified-senders) or by pulling it from the Sender\'s detail page URL in the SendGrid App.',
              })
              .exactOptional(),
            subject: z
              .string()
              .meta({
                description:
                  'The subject line of the Single Send. Do not include this field when using a `design_id`.',
              })
              .exactOptional(),
            suppression_group_id: z
              .int()
              .nullable()
              .meta({
                description:
                  'The ID of the Suppression Group to allow recipients to unsubscribe — you must provide this or the `custom_unsubscribe_url`.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        name: z.string().min(1).max(100).meta({ description: 'The name of the Single Send.' }),
        send_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The ISO 8601 time at which to send the Single Send — this must be set for a future time.',
          })
          .exactOptional(),
        send_to: z
          .object({
            all: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Set to `true` to send to All Contacts. If set to `false`, at least one `list_ids` or `segment_ids` value must be provided before the Single Send is scheduled to be sent to recipients.',
              })
              .exactOptional(),
            list_ids: z
              .array(z.uuid())
              .max(10)
              .meta({ description: 'The recipient List IDs that will receive the Single Send.' })
              .exactOptional(),
            segment_ids: z
              .array(z.uuid())
              .max(10)
              .meta({ description: 'The recipient Segment IDs that will receive the Single Send.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(SinglesendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingSinglesendsIdSchedule: t.procedure
    .input(
      z.object({
        id: z.string(),
        send_at: z
          .literal('now')
          .meta({
            description:
              'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
          }),
      }),
    )
    .output(
      z.object({
        send_at: z.iso.datetime({ offset: true }).meta({ description: '' }).exactOptional(),
        status: z.literal('scheduled').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSinglesendsIdSchedule: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SinglesendScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomations: t.procedure
    .input(
      z.object({
        automation_ids: z.array(z.string()).min(1).max(25).exactOptional(),
        page_size: z.int().min(1).max(100).default(50).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(AutomationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomationsExport: t.procedure
    .input(
      z.object({
        ids: z.array(z.string()).min(1).max(50).exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
      }),
    )
    .output(z.string().meta({ description: 'CSV data' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        group_by: z.array(z.literal('step_id')).exactOptional(),
        step_ids: z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        aggregated_by: z.enum(['day', 'total']).default('total').exactOptional(),
        start_date: z.iso.date().default('').exactOptional(),
        end_date: z.iso.date().default('').exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
        page_size: z.int().min(1).max(100).default(50).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(AutomationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomationsIdLinks: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        group_by: z.array(z.literal('step_id')).exactOptional(),
        step_ids: z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        page_size: z.int().min(1).max(100).default(50).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(AutomationsLinkStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesends: t.procedure
    .input(
      z.object({
        singlesend_ids: z.array(z.string()).min(1).max(25).exactOptional(),
        page_size: z.int().min(1).max(100).default(50).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(SinglesendsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesendsExport: t.procedure
    .input(
      z.object({
        ids: z.array(z.string()).min(1).max(50).exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
      }),
    )
    .output(z.string().meta({ description: 'CSV data' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesendsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        aggregated_by: z.enum(['day', 'total']).default('total').exactOptional(),
        start_date: z.iso.date().default('').exactOptional(),
        end_date: z.iso.date().default('').exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
        page_size: z.int().min(1).max(100).default(50).exactOptional(),
        page_token: z.string().exactOptional(),
        group_by: z.array(z.enum(['ab_variation', 'ab_phase'])).exactOptional(),
      }),
    )
    .output(SinglesendsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesendsIdLinks: t.procedure
    .input(
      z.object({
        id: z.string(),
        page_size: z.int().min(1).max(100).default(50).exactOptional(),
        page_token: z.string().exactOptional(),
        group_by: z.array(z.enum(['ab_variation', 'ab_phase'])).exactOptional(),
        ab_variation_id: z.uuid().exactOptional(),
        ab_phase_id: z.enum(['test', 'send']).exactOptional(),
      }),
    )
    .output(SinglesendsLinkStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingTestSendEmail: t.procedure
    .input(
      z
        .object({
          custom_unsubscribe_url: z
            .string()
            .meta({ description: 'A custom unsubscribe URL.' })
            .exactOptional(),
          emails: z
            .array(z.email())
            .min(1)
            .max(10)
            .refine((val) => new Set(val).size === val.length)
            .meta({
              description: 'An array of email addresses you want to send the test message to.',
            }),
          from_address: z
            .email()
            .meta({
              description: 'You can either specify this address or specify a verified sender ID.',
            })
            .exactOptional(),
          sender_id: z
            .int()
            .meta({
              description:
                'This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email.',
            })
            .exactOptional(),
          suppression_group_id: z.int().exactOptional(),
          template_id: z
            .uuid()
            .meta({
              description:
                'The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used.',
            }),
          version_id_override: z
            .uuid()
            .meta({
              description:
                ' You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used.',
            })
            .exactOptional(),
        })
        .meta({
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
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
