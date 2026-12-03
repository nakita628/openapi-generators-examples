import { os } from '@orpc/server'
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

export const getMarketingContacts = os
  .route({
    method: 'GET',
    path: '/marketing/contacts',
    tags: ['Contacts'],
    summary: 'Get Sample Contacts',
    description:
      '**This endpoint will return up to 50 of the most recent contacts uploaded or attached to a list**. \n\nThis list will then be sorted by email address.\n\nThe full contact count is also returned.\n\nPlease note that pagination of the contacts has been deprecated.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
  })
  .output(
    v.partial(
      v.object({
        _metadata: SelfmetadataSchema,
        contact_count: v.pipe(v.number(), v.integer()),
        result: v.array(ContactDetails3Schema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMarketingContacts = os
  .route({
    method: 'PUT',
    path: '/marketing/contacts',
    tags: ['Contacts'],
    summary: 'Add or Update a Contact',
    description:
      '**This endpoint allows the [upsert](https://en.wiktionary.org/wiki/upsert) (insert or update) of up to 30,000 contacts, or 6MB of data, whichever is lower**. \n\nBecause the creation and update of contacts is an asynchronous process, the response will not contain immediate feedback on the processing of your upserted contacts. Rather, it will contain an HTTP 202 response indicating the contacts are queued for processing or an HTTP 4XX error containing validation errors. Should you wish to get the resulting contact\'s ID or confirm your contacts have been updated or added, you can use the "Get Contacts by Emails" endpoint. \n\nPlease note that custom fields need to have been already created if you wish to set their values for the contacts being upserted. To do this, please use the "Create Custom Field Definition" endpoint.\n\nYou will see a `job_id` in the response to your request. This can be used to check the status of your upsert job. To do so, please use the "Import Contacts Status" endpoint.\n\nIf the contact already exists in the system, any entries submitted via this endpoint will update the existing contact. The contact to update will be determined only by the `email` field and any fields omitted from the request will remain as they were. A contact\'s ID cannot be used to update the contact.\n\nThe email field will be changed to all lower-case. If a contact is added with an email that exists but contains capital letters, the existing contact with the all lower-case email will be updated.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
    successStatus: 202,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingContacts = os
  .route({
    method: 'DELETE',
    path: '/marketing/contacts',
    tags: ['Contacts'],
    summary: 'Delete Contacts',
    description:
      '**This endpoint can be used to delete one or more contacts**.\n\nThe query parameter `ids` must set to a comma-separated list of contact IDs for bulk contact deletion.\n\nThe query parameter `delete_all_contacts` must be set to `"true"` to delete **all** contacts. \n\nYou must set either `ids` or `delete_all_contacts`.\n\nDeletion jobs are processed asynchronously.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
    successStatus: 202,
  })
  .input(v.object({ delete_all_contacts: v.optional(v.string()), ids: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.object({ job_id: v.pipe(v.object({}), v.description('The deletion job ID.')) }),
      v.description('The deletion job has been accepted and is being processed.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingContactsBatch = os
  .route({
    method: 'POST',
    path: '/marketing/contacts/batch',
    tags: ['Contacts'],
    summary: 'Get Batched Contacts by IDs',
    description:
      '**This endpoint is used to retrieve a set of contacts identified by their IDs.**\n\nThis can be more efficient endpoint to get contacts than making a series of individual `GET` requests to the "Get a Contact by ID" endpoint.\n\nYou can supply up to 100 IDs. Pass them into the `ids` field in your request body as an array or one or more strings.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
  })
  .input(
    v.pipe(
      v.object({ ids: v.pipe(v.array(v.string()), v.maxLength(100)) }),
      v.description('Array of IDs'),
      v.metadata({ examples: [{ ids: ['1234', '1235'] }] }),
    ),
  )
  .output(v.partial(v.object({ result: v.array(ContactDetails3Schema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingContactsCount = os
  .route({
    method: 'GET',
    path: '/marketing/contacts/count',
    tags: ['Contacts'],
    summary: 'Get Total Contact Count',
    description:
      '**This endpoint returns the total number of contacts you have stored.**\n\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingContactsExports = os
  .route({
    method: 'GET',
    path: '/marketing/contacts/exports',
    tags: ['Contacts'],
    summary: 'Get All Existing Exports',
    description:
      '**Use this endpoint to retrieve details of all current exported jobs**.\n\nIt will return an array of objects, each of which records an export job in flight or recently completed. \n\nEach object\'s `export_type` field will tell you which kind of export it is and its `status` field will indicate what stage of processing it has reached. Exports which are `ready` will be accompanied by a `urls` field which lists the URLs of the export\'s downloadable files — there will be more than one if you specified a maximum file size in your initial export request.\n\nUse this endpoint if you have exports in flight but do not know their IDs, which are required for the "Export Contacts Status" endpoint.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingContactsExports = os
  .route({
    method: 'POST',
    path: '/marketing/contacts/exports',
    tags: ['Contacts'],
    summary: 'Export Contacts',
    description:
      '**Use this endpoint to export lists or segments of contacts**.\n\nIf you would just like to have a link to the exported list sent to your email set the `notifications.email` option to `true` in the `POST` payload.\n\nIf you would like to download the list, take the `id` that is returned and use the "Export Contacts Status" endpoint to get the `urls`. Once you have the list of URLs, make a `GET` request to each URL provided to download your CSV file(s).\n\nYou specify the segements and or/contact lists you wish to export by providing the relevant IDs in, respectively, the `segment_ids` and `list_ids` fields in the request body.\n\nThe lists will be provided in either JSON or CSV files. To specify which of these you would required, set the request body `file_type` field to `json` or `csv`.\n\nYou can also specify a maximum file size (in MB). If the export file is larger than this, it will be split into multiple files.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
    successStatus: 202,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingContactsExportsId = os
  .route({
    method: 'GET',
    path: '/marketing/contacts/exports/{id}',
    tags: ['Contacts'],
    summary: 'Export Contacts Status',
    description:
      '**This endpoint can be used to check the status of a contact export job**. \n\nTo use this call, you will need the `id` from the "Export Contacts" call.\n\nIf you would like to download a list, take the `id` that is returned from the "Export Contacts" endpoint and make an API request here to get the `urls`. Once you have the list of URLs, make a `GET` request on each URL to download your CSV file(s).\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
  })
  .input(v.object({ id: v.string() }))
  .output(ContactExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMarketingContactsImports = os
  .route({
    method: 'PUT',
    path: '/marketing/contacts/imports',
    tags: ['Contacts'],
    summary: 'Import Contacts',
    description:
      '**This endpoint allows a CSV upload containing up to one million contacts or 5GB of data, whichever is smaller.**\n\nImports take place asynchronously: the endpoint returns a URL (`upload_uri`) and HTTP headers (`upload_headers`) which can subsequently be used to `PUT` a file of contacts to be  imported into our system.\n\nUploaded CSV files may also be [gzip-compressed](https://en.wikipedia.org/wiki/Gzip).\n\nIn either case, you must include the field `file_type` with the value `csv` in your request body.\n\nThe `field_mappings` paramter is a respective list of field definition IDs to map the uploaded CSV columns to. It allows you to use CSVs where one or more columns are skipped (`null`) or remapped to the contact field. \n\nFor example, if `field_mappings` is set to `[null, "w1", "_rf1"]`, this means skip column 0, map column 1 to the custom field with the ID `w1`, and map column 2 to the reserved field with the ID `_rf1`. See the "Get All Field Definitions" endpoint to fetch your custom and reserved field IDs to use with `field_mappings`.\n\nOnce you recieve the response body you can then initiate a **second** API call where you use the supplied URL and HTTP header to upload your file. For example:\n\n`curl --upload-file "file/path.csv" "URL_GIVEN" -H \'HEADER_GIVEN\'`\n\nIf you\'d like to monitor the status of your import job, use the `job_id` and the "Import Contacts Status" endpoint.\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingContactsImportsId = os
  .route({
    method: 'GET',
    path: '/marketing/contacts/imports/{id}',
    tags: ['Contacts'],
    summary: 'Import Contacts Status',
    description:
      '**This endpoint can be used to check the status of a contact import job**. \n\nUse the `job_id` from the "Import Contacts," "Add or Update a Contact," or "Delete Contacts" endpoints as the `id` in the path parameter.\n\nIf there is an error with your `PUT` request, download the `errors_url` file and open it to view more details.\n\nThe job `status` field indicates whether the job is `pending`, `completed`, `errored`, or `failed`. \n\nPending means not started. Completed means finished without any errors. Errored means finished with some errors. Failed means finshed with all errors, or the job was entirely unprocessable: for example, if you attempt to import file format we do not support.\n\nThe `results` object will have fields depending on the job type.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
  })
  .input(v.object({ id: v.string() }))
  .output(ContactImportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingContactsSearch = os
  .route({
    method: 'POST',
    path: '/marketing/contacts/search',
    tags: ['Contacts'],
    summary: 'Search Contacts',
    description:
      "**Use this endpoint to locate contacts**.\n\nThe request body's `query` field accepts valid [SGQL](https://sendgrid.com/docs/for-developers/sending-email/segmentation-query-language/) for searching for a contact.\n\nBecause contact emails are stored in lower case, using SGQL to search by email address requires the provided email address to be in lower case. The SGQL `lower()` function can be used for this.\n\nOnly the first 50 contacts that meet the search criteria will be returned.\n\nIf the query takes longer than 20 seconds, a `408 Request Timeout` status will be returned.\n\nFormatting the `created_at` and `updated_at` values as Unix timestamps is deprecated. Instead they are returned as ISO format as string.\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingContactsSearchEmails = os
  .route({
    method: 'POST',
    path: '/marketing/contacts/search/emails',
    tags: ['Contacts'],
    summary: 'Get Contacts by Emails',
    description:
      '**This endpoint allows you to retrieve up to 100 contacts matching the searched `email` address(es), including any `alternate_emails`.** \n\nEmail addresses are unique to a contact, meaning this endpoint can treat an email address as a primary key to search by. The contact object associated with the address, whether it is their `email` or one of their `alternate_emails` will be returned if matched.\n\nEmail addresses in the search request do not need to match the case in which they\'re stored, but the email addresses in the result will be all lower case. Empty strings are excluded from the search and will not be returned.\n\nThis endpoint should be used in place of the "Search Contacts" endpoint when you can provide exact email addresses and do not need to include other [Segmentation Query Language (SGQL)](https://sendgrid.com/docs/for-developers/sending-email/segmentation-query-language/) filters when searching.\n\nIf you need to access a large percentage of your contacts, we recommend exporting your contacts with the "Export Contacts" endpoint and filtering the results client side.\n\nThis endpoint returns a `200` status code when any contacts match the address(es) you supplied. When searching multiple addresses in a single request, it is possible that some addresses will match a contact while others will not. When a partially successful search like this is made, the matching contacts are returned in an object and an error message is returned for the email address(es) that are not found. \n\nThis endpoint returns a `404` status code when no contacts are found for the provided email address(es).\n\nA `400` status code is returned if any searched addresses are invalid.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingContactsId = os
  .route({
    method: 'GET',
    path: '/marketing/contacts/{id}',
    tags: ['Contacts'],
    summary: 'Get a Contact by ID',
    description:
      '**This endpoint returns the full details and all fields for the specified contact**.\n\nThe "Get Contacts by Emails" endpoint can be used to get the ID of a contact.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
  })
  .input(v.object({ id: v.string() }))
  .output(ContactDetails3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingFieldDefinitions = os
  .route({
    method: 'GET',
    path: '/marketing/field_definitions',
    tags: ['Custom Fields'],
    summary: 'Get All Field Definitions',
    description: '**This endpoint retrieves all defined Custom Fields and Reserved Fields.**',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingFieldDefinitions = os
  .route({
    method: 'POST',
    path: '/marketing/field_definitions',
    tags: ['Custom Fields'],
    summary: 'Create Custom Field Definition',
    description:
      '**This endpoint creates a new custom field definition.**\n\nCustom field definitions are created with the given `name` and `field_type`. Although field names are stored in a case-sensitive manner, all field names must be case-insensitively unique. This means you may create a field named `CamelCase` or `camelcase`, but not both. Additionally, a Custom Field name cannot collide with any Reserved Field names. You should save the returned `id` value in order to update or delete the field at a later date. You can have up to 120 custom fields.\n\nThe custom field name should be created using only alphanumeric characters (A-Z and 0-9) and underscores (\\_). Custom fields can only begin with letters  A-Z or underscores (_). The field type can be date, text, or number fields. The field type is important for creating segments from your contact database.\n\n**Note: Creating a custom field that begins with a number will cause issues with sending in Marketing Campaigns.**',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingFieldDefinitionsCustomFieldId = os
  .route({
    method: 'DELETE',
    path: '/marketing/field_definitions/{custom_field_id}',
    tags: ['Custom Fields'],
    summary: 'Delete Custom Field Definition',
    description:
      '**This endpoint deletes a defined Custom Field.**\n\nYou cand delete only Custom Fields; Reserved Fields cannot be deleted.',
    successStatus: 204,
  })
  .input(v.object({ custom_field_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMarketingFieldDefinitionsCustomFieldId = os
  .route({
    method: 'PATCH',
    path: '/marketing/field_definitions/{custom_field_id}',
    tags: ['Custom Fields'],
    summary: 'Update Custom Field Definition',
    description:
      '**This endopoint allows you to update a defined Custom Field.**\n\nOnly your Custom fields can be modified; Reserved Fields cannot be updated.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingLists = os
  .route({
    method: 'GET',
    path: '/marketing/lists',
    tags: ['Lists'],
    summary: 'Get All Lists',
    description: '**This endpoint returns an array of all of your contact lists.**',
  })
  .input(
    v.object({
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page_token: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ _metadata: MetadataSchema, result: v.array(ListSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingLists = os
  .route({
    method: 'POST',
    path: '/marketing/lists',
    tags: ['Lists'],
    summary: 'Create List',
    description:
      '**This endpoint creates a new contacts list.**\n\nOnce you create a list, you can use the UI to [trigger an automation](https://sendgrid.com/docs/ui/sending-email/getting-started-with-automation/#create-an-automation) every time you add a new contact to the list.\n\nA link to the newly created object is in `_metadata`.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingListsId = os
  .route({
    method: 'GET',
    path: '/marketing/lists/{id}',
    tags: ['Lists'],
    summary: 'Get a List by ID',
    description:
      '**This endpoint returns data about a specific list.**\n\nSetting the optional parameter `contact_sample=true` returns the `contact_sample` in the response body. Up to fifty of the most recent contacts uploaded or attached to a list will be returned, sorted alphabetically, by email address.\n\nThe full contact count is also returned.',
  })
  .input(
    v.object({
      id: v.string(),
      contact_sample: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.intersect([ListSchema, v.partial(v.object({ contact_sample: ContactDetails2Schema }))]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingListsId = os
  .route({
    method: 'DELETE',
    path: '/marketing/lists/{id}',
    tags: ['Lists'],
    summary: 'Delete a list',
    description:
      '**This endpoint allows you to deletes a specific list.**\n\nOptionally, you can also delete contacts associated to the list. The query parameter, `delete_contacts=true`, will delete the list and start an asynchronous job to delete associated contacts.',
  })
  .input(
    v.object({
      id: v.string(),
      delete_contacts: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.partial(v.object({ job_id: v.pipe(v.string(), v.description('job_id of the async job')) })),
      v.description('The delete has been accepted and is processing.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMarketingListsId = os
  .route({
    method: 'PATCH',
    path: '/marketing/lists/{id}',
    tags: ['Lists'],
    summary: 'Update List',
    description: '**This endpoint updates the name of a list.**',
  })
  .input(
    v.object({
      id: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Your name for your list.'))),
    }),
  )
  .output(ListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingListsIdContacts = os
  .route({
    method: 'DELETE',
    path: '/marketing/lists/{id}/contacts',
    tags: ['Lists'],
    summary: 'Remove Contacts from a List',
    description:
      '**This endpoint allows you to remove contacts from a given list.**\n\nThe contacts will not be deleted. Only their list membership will be changed.',
    successStatus: 202,
  })
  .input(v.object({ id: v.string(), contact_ids: v.pipe(v.string(), v.minCodePoints(1)) }))
  .output(
    v.pipe(
      v.partial(v.object({ job_id: v.pipe(v.string(), v.description('job_id of the async job')) })),
      v.description('The removal is accepted and processing.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingListsIdContactsCount = os
  .route({
    method: 'GET',
    path: '/marketing/lists/{id}/contacts/count',
    tags: ['Lists'],
    summary: 'Get List Contact Count',
    description: '**This endpoint returns the number of contacts on a specific list.**',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.partial(
      v.object({
        billable_count: v.pipe(v.number(), v.integer()),
        contact_count: v.pipe(v.number(), v.integer()),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingSegments = os
  .route({
    method: 'GET',
    path: '/marketing/segments',
    tags: ['segmenting contacts', 'Segmenting Contacts'],
    summary: 'Get List of Segments',
    description:
      '**This endpoint allows you to retrieve a list of segments.**\n\nThe query param `parent_list_ids` is treated as a filter.  Any match will be returned.  0 matches will return a response code of 200 with an empty `results` array.\n\n`parent_list_ids` | `no_parent_list_id` | `result`\n-----------------:|:--------------------:|:-------------\nempty | false | all segments\nvalues | false | segments filtered by list_ids\nvalues | true | segments filtered by list_ids and segments with no parent list_ids\nempty | true | segments with no parent list_ids',
  })
  .input(
    v.object({
      parent_list_ids: v.optional(v.string()),
      no_parent_list_id: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingSegments = os
  .route({
    method: 'POST',
    path: '/marketing/segments',
    tags: ['segmenting contacts', 'Segmenting Contacts'],
    summary: 'Create Segment',
    description: '**This endpoint allows you to create a segment.**',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingSegments20 = os
  .route({
    method: 'GET',
    path: '/marketing/segments/2.0',
    tags: ['Segmenting Contacts V2 - Beta'],
    summary: 'Get List of Segments',
    description:
      "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**\n\nThe query param `parent_list_ids` is treated as a filter.  Any match will be returned.  0 matches will return a response code of 200 with an empty `results` array.\n\n`parent_list_ids` | `no_parent_list_id` | `result`\n-----------------:|:--------------------:|:-------------\nempty | false | all segments\nvalues | false | segments filtered by list_ids\nvalues | true | segments filtered by list_ids and segments with no parent list_ids\nempty | true | segments with no parent list_ids",
  })
  .input(
    v.object({
      parent_list_ids: v.optional(v.string()),
      no_parent_list_id: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(AllSegmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingSegments20 = os
  .route({
    method: 'POST',
    path: '/marketing/segments/2.0',
    tags: ['Segmenting Contacts V2 - Beta'],
    summary: 'Create Segment',
    description:
      "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**\n\nSegment `name` has to be unique. A user can not create a new segment with an existing segment name.",
    successStatus: 201,
  })
  .input(SegmentWriteV2Schema)
  .output(SegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingSegments20SegmentId = os
  .route({
    method: 'GET',
    path: '/marketing/segments/2.0/{segment_id}',
    tags: ['Segmenting Contacts V2 - Beta'],
    summary: 'Get Segment by ID',
    description:
      "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**",
  })
  .input(
    v.object({
      segment_id: v.string(),
      contacts_sample: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(SegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingSegments20SegmentId = os
  .route({
    method: 'DELETE',
    path: '/marketing/segments/2.0/{segment_id}',
    tags: ['Segmenting Contacts V2 - Beta'],
    summary: 'Delete segment',
    description:
      "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**",
    successStatus: 202,
  })
  .input(v.object({ segment_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMarketingSegments20SegmentId = os
  .route({
    method: 'PATCH',
    path: '/marketing/segments/2.0/{segment_id}',
    tags: ['Segmenting Contacts V2 - Beta'],
    summary: 'Update Segment',
    description:
      "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**\n\nSegment `name` has to be unique. A user can not create a new segment with an existing segment name.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingSegmentsDelete = os
  .route({
    method: 'POST',
    path: '/marketing/segments/delete',
    tags: ['Segmenting Contacts'],
    summary: 'Bulk Delete Segments',
    description:
      'This endpoint allows you to delete segments in bulk.\n\nIf the segments are used by automations or the segments do not exist in the database, the segment IDs that could not be deleted along with automation IDs that are associated to those segments will be returned.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingSegmentsSegmentId = os
  .route({
    method: 'GET',
    path: '/marketing/segments/{segment_id}',
    tags: ['segmenting contacts', 'Segmenting Contacts'],
    summary: 'Get Segment by ID',
    description: '**This endpoint allows you to retrieve a single segment by ID.**',
  })
  .input(
    v.object({
      segment_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.codePoints(36),
      ),
      query_json: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(FullSegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingSegmentsSegmentId = os
  .route({
    method: 'DELETE',
    path: '/marketing/segments/{segment_id}',
    tags: ['segmenting contacts', 'Segmenting Contacts'],
    summary: 'Delete Segment',
    description:
      '**This endpoint allows you to delete a segment by `segment_id`.**\n\nNote that deleting a segment does not delete the contacts associated with the segment by default. Contacts associated with a deleted segment will remain in your list of all contacts and any other segments they belong to.',
    successStatus: 202,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMarketingSegmentsSegmentId = os
  .route({
    method: 'PATCH',
    path: '/marketing/segments/{segment_id}',
    tags: ['segmenting contacts', 'Segmenting Contacts'],
    summary: 'Update Segment',
    description:
      '**This endpoint allows you to update a segment.**\n\nSegment `name` needs to be unique. A user can not update a segment name to an existing one.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingSenders = os
  .route({
    method: 'POST',
    path: '/marketing/senders',
    tags: ['Senders'],
    summary: 'Create a Sender Identity',
    description:
      '**This endpoint allows you to create a new sender identity.**\n\n*You may create up to 100 unique sender identities.*\n\nSender identities are required to be verified before use. If your domain has been authenticated, a new sender identity will auto verify on creation. Otherwise an email will be sent to the `from.email`.',
    successStatus: 201,
  })
  .input(
    v.pipe(
      v.object({
        address: v.pipe(v.string(), v.description('The physical address of the sender identity.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingSinglesends = os
  .route({
    method: 'GET',
    path: '/marketing/singlesends',
    tags: ['Single Sends'],
    summary: 'Get All Single Sends',
    description:
      "**This endpoint allows you to retrieve all your Single Sends.**\n\nReturns all of your Single Sends with condensed details about each, including the Single Sends' IDs. For more details about an individual Single Send, pass the Single Send's ID to the `/marketing/singlesends/{id}` endpoint.",
  })
  .input(
    v.object({
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_token: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({ _metadata: MetadataSchema, result: v.array(SinglesendResponseShortSchema) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingSinglesends = os
  .route({
    method: 'POST',
    path: '/marketing/singlesends',
    tags: ['Single Sends'],
    summary: 'Create Single Send',
    description:
      '**This endpoint allows you to create a new Single Send.**\n\nPlease note that if you are migrating from the previous version of Single Sends, you no longer need to pass a template ID with your request to this endpoint. Instead, you will pass all template data in the `email_config` object.',
    successStatus: 201,
  })
  .input(SinglesendRequestSchema)
  .output(SinglesendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingSinglesends = os
  .route({
    method: 'DELETE',
    path: '/marketing/singlesends',
    tags: ['Single Sends'],
    summary: 'Bulk Delete Single Sends',
    description:
      "**This endpoint allows you to delete multiple Single Sends using an array of Single Sends IDs.**\n\nTo first retrieve all your Single Sends' IDs, you can make a GET request to the `/marketing/singlensends` endpoint.\n\nPlease note that a DELETE request is permanent, and your Single Sends will not be recoverable after deletion.",
    successStatus: 204,
  })
  .input(
    v.object({
      ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
          v.maxLength(50),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingSinglesendsCategories = os
  .route({
    method: 'GET',
    path: '/marketing/singlesends/categories',
    tags: ['Single Sends'],
    summary: 'Get All Categories',
    description:
      '**This endpoint allows you to retrieve all the categories associated with your Single Sends.**\n\nThis endpoint will return your latest 1,000 categories.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingSinglesendsSearch = os
  .route({
    method: 'POST',
    path: '/marketing/singlesends/search',
    tags: ['Single Sends'],
    summary: 'Get Single Sends Search',
    description:
      '**This endpoint allows you to search for Single Sends based on specified criteria.**\n\nYou can search for Single Sends by passing a combination of values using the `name`, `status`, and `categories` request body fields.\n\nFor example, if you want to search for all Single Sends that are "drafts" or "scheduled" and also associated with the category "shoes," your request body may look like the example below.\n\n```javascript\n{\n  "status": [\n    "draft",\n    "scheduled"\n  ],\n  "categories": [\n    "shoes"\n  ],\n}\n```',
  })
  .input(
    v.object({
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_token: v.optional(v.string()),
      categories: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'categories to associate with this Single Send, match any single send that has at least one of the categories',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('leading and trailing wildcard search on name of the Single Send'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.picklist(['draft', 'scheduled', 'triggered'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('current status of the Single Send'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ _metadata: MetadataSchema, result: v.array(SinglesendResponseShortSchema) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingSinglesendsId = os
  .route({
    method: 'GET',
    path: '/marketing/singlesends/{id}',
    tags: ['Single Sends'],
    summary: 'Get Single Send by ID',
    description:
      '**This endpoint allows you to retrieve details about one Single Send using a Single Send ID.**\n\nYou can retrieve all of your Single Sends by making a GET request to the `/marketing/singlesends` endpoint.',
  })
  .input(v.object({ id: v.string() }))
  .output(SinglesendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingSinglesendsId = os
  .route({
    method: 'POST',
    path: '/marketing/singlesends/{id}',
    tags: ['Single Sends'],
    summary: 'Duplicate Single Send',
    description:
      "**This endpoint allows you to duplicate an existing Single Send using its Single Send ID.**\n\nDuplicating a Single Send is useful when you want to create a Single Send but don't want to start from scratch. Once duplicated, you can update or edit the Single Send by making a PATCH request to the `/marketing/singlesends/{id}` endpoint.\n \nIf you leave the `name` field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text “Copy of ” prepended to it. The `name` field length is limited to 100 characters, so the end of the new Single Send name, including “Copy of ”, will be trimmed if the name exceeds this limit.",
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingSinglesendsId = os
  .route({
    method: 'DELETE',
    path: '/marketing/singlesends/{id}',
    tags: ['Single Sends'],
    summary: 'Delete Single Send by ID',
    description:
      "**This endpoint allows you to delete one Single Send using a Single Send ID.**\n\nTo first retrieve all your Single Sends' IDs, you can make a GET request to the `/marketing/singlensends` endpoint.\n\nPlease note that a `DELETE` request is permanent, and your Single Send will not be recoverable after deletion.",
    successStatus: 204,
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMarketingSinglesendsId = os
  .route({
    method: 'PATCH',
    path: '/marketing/singlesends/{id}',
    tags: ['Single Sends'],
    summary: 'Update Single Send',
    description:
      '**This endpoint allows you to update a Single Send using a Single Send ID.**\n\nYou only need to pass the fields you want to update. Any blank/missing fields will remain unaltered.',
    successStatus: 202,
  })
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
              v.description('The name of the IP Pool from which the Single Send emails are sent.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMarketingSinglesendsIdSchedule = os
  .route({
    method: 'PUT',
    path: '/marketing/singlesends/{id}/schedule',
    tags: ['Single Sends'],
    summary: 'Schedule Single Send',
    description:
      '**This endpoint allows you to schedule a Single Send for future delivery using a Single Send ID.**\n\nTo schedule a Single Send, you must pass a date string in ISO 8601 time format (yyyy-MM-ddTHH:mm:ssZ)  using the required `send_at` field. For example, the ISO 8601 format for 9:00 AM UTC on May 6, 2020 would be `2020-05-06T09:00:00Z`. You may also pass the string `"now"` to send the Single Send immediately.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingSinglesendsIdSchedule = os
  .route({
    method: 'DELETE',
    path: '/marketing/singlesends/{id}/schedule',
    tags: ['Single Sends'],
    summary: 'Delete Single Send Schedule',
    description:
      '**This endpoint allows you to cancel a scheduled Single Send using a Single Send ID.**\n\nMaking a DELETE request to this endpoint will cancel the scheduled sending of a Single Send. The request will not delete the Single Send itself. Deleting a Single Send can be done by passing a DELETE request to `/marketing/singlesends/{id}`.',
  })
  .input(v.object({ id: v.string() }))
  .output(SinglesendScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingStatsAutomations = os
  .route({
    method: 'GET',
    path: '/marketing/stats/automations',
    tags: ['Marketing Campaigns Stats'],
    summary: 'Get All Automation Stats',
    description:
      '**This endpoint allows you to retrieve stats for all your Automations.**\n\nBy default, all of your Automations will be returned, but you can specify a selection by passing in a comma-separated list of Automation IDs as the value of the query string parameter `automation_ids`.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
  })
  .input(
    v.object({
      automation_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
          v.maxLength(25),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      page_token: v.optional(v.string()),
    }),
  )
  .output(AutomationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingStatsAutomationsExport = os
  .route({
    method: 'GET',
    path: '/marketing/stats/automations/export',
    tags: ['Marketing Campaigns Stats'],
    summary: 'Export Automation Stats',
    description:
      '**This endpoint allows you to export Automation stats as CSV data**.\n\nYou can specify one Automation or many: include as many Automation IDs as you need, separating them with commas, as the value of the `ids` query string paramter.\n\nThe data is returned as plain text response but in CSV format, so your application making the call can present the information in whatever way is most appropriate, or just save the data as a `.csv` file.',
  })
  .input(
    v.object({
      ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
          v.maxLength(50),
        ),
      ),
      timezone: v.optional(v.optional(v.string(), 'UTC')),
    }),
  )
  .output(v.pipe(v.string(), v.description('CSV data')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingStatsAutomationsId = os
  .route({
    method: 'GET',
    path: '/marketing/stats/automations/{id}',
    tags: ['Marketing Campaigns Stats'],
    summary: 'Get Automation Stats by ID',
    description:
      '**This endpoint allows you to retrieve stats for a single Automation using its ID.**\n\nMultiple Automation IDs can be retrieved using the "Get All Automation Stats" endpoint. Once you have an ID, this endpoint will return detailed stats for the single automation specified.\n\nYou may constrain the stats returned using the `start_date` and `end_date` query string parameters. You can also use the `group_by` and `aggregated_by` query string parameters to further refine the stats returned.',
  })
  .input(
    v.object({
      id: v.string(),
      group_by: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('step_id')),
        ),
      ),
      step_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      aggregated_by: v.optional(v.optional(v.picklist(['day', 'total']), 'total')),
      start_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          '',
        ),
      ),
      end_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          '',
        ),
      ),
      timezone: v.optional(v.optional(v.string(), 'UTC')),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      page_token: v.optional(v.string()),
    }),
  )
  .output(AutomationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingStatsAutomationsIdLinks = os
  .route({
    method: 'GET',
    path: '/marketing/stats/automations/{id}/links',
    tags: ['Marketing Campaigns Stats'],
    summary: 'Get Automation Click Tracking Stats by ID',
    description:
      '**This endpoint lets you retrieve click-tracking stats for a single Automation**.\n\nThe stats returned list the URLs embedded in your Automation and the number of clicks each one received.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      group_by: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('step_id')),
        ),
      ),
      step_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      page_token: v.optional(v.string()),
    }),
  )
  .output(AutomationsLinkStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingStatsSinglesends = os
  .route({
    method: 'GET',
    path: '/marketing/stats/singlesends',
    tags: ['Marketing Campaigns Stats'],
    summary: 'Get All Single Sends Stats',
    description:
      '**This endpoint allows you to retrieve stats for all your Single Sends.**\n\nBy default, all of your Single Sends will be returned, but you can specify a selection by passing in a comma-separated list of Single Send IDs as the value of the query string parameter `singlesend_ids`.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
  })
  .input(
    v.object({
      singlesend_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
          v.maxLength(25),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      page_token: v.optional(v.string()),
    }),
  )
  .output(SinglesendsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingStatsSinglesendsExport = os
  .route({
    method: 'GET',
    path: '/marketing/stats/singlesends/export',
    tags: ['Marketing Campaigns Stats'],
    summary: 'Export Single Send Stats',
    description:
      '**This endpoint allows you to export Single Send stats as .CSV data**.\n\nYou can specify one Single Send or many: include as many Single Send IDs as you need, separating them with commas, as the value of the `ids` query string paramter.\n\nThe data is returned as plain text response but in .CSV format, so your application making the call can present the information in whatever way is most appropriate, or just save the data as a .csv file.',
  })
  .input(
    v.object({
      ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
          v.maxLength(50),
        ),
      ),
      timezone: v.optional(v.optional(v.string(), 'UTC')),
    }),
  )
  .output(v.pipe(v.string(), v.description('CSV data')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingStatsSinglesendsId = os
  .route({
    method: 'GET',
    path: '/marketing/stats/singlesends/{id}',
    tags: ['Marketing Campaigns Stats'],
    summary: 'Get Single Send Stats by ID',
    description:
      '**This endpoint allows you to retrieve stats for an individual Single Send using a Single Send ID.**\n\nMultiple Single Send IDs can be retrieved using the "Get All Single Sends Stats" endpoint. Once you have an ID, this endpoint will return detailed stats for the Single Send specified.\n\nYou may constrain the stats returned using the `start_date` and `end_date` query string parameters. You can also use the `group_by` and `aggregated_by` query string parameters to further refine the stats returned.',
  })
  .input(
    v.object({
      id: v.string(),
      aggregated_by: v.optional(v.optional(v.picklist(['day', 'total']), 'total')),
      start_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          '',
        ),
      ),
      end_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          '',
        ),
      ),
      timezone: v.optional(v.optional(v.string(), 'UTC')),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      page_token: v.optional(v.string()),
      group_by: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['ab_variation', 'ab_phase'])),
        ),
      ),
    }),
  )
  .output(SinglesendsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingStatsSinglesendsIdLinks = os
  .route({
    method: 'GET',
    path: '/marketing/stats/singlesends/{id}/links',
    tags: ['Marketing Campaigns Stats'],
    summary: 'Get Single Send Click Tracking Stats by ID',
    description:
      '**This endpoint lets you retrieve click-tracking stats for one Single Send**.\n\nThe stats returned list the URLs embedded in the specified Single Send and the number of clicks each one received.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
  })
  .input(
    v.object({
      id: v.string(),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      page_token: v.optional(v.string()),
      group_by: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['ab_variation', 'ab_phase'])),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingTestSendEmail = os
  .route({
    method: 'POST',
    path: '/marketing/test/send_email',
    tags: ['Send Test Email'],
    summary: 'Send a Test Marketing Email',
    description:
      '**This endpoint allows you to send a test marketing email to a list of email addresses**.\n\nBefore sending a marketing message, you can test it using this endpoint. You may specify up to **10 contacts** in the `emails` request body field. You must also specify a `template_id` and include either a `from_address` or `sender_id`. You can manage your templates with the [Twilio SendGrid App](https://mc.sendgrid.com/dynamic-templates) or the [Transactional Templates API](https://sendgrid.api-docs.io/v3.0/transactional-templates).\n\n> Please note that this endpoint works with Dynamic Transactional Templates only. Legacy Transactional Templates will not be delivered.\n\nFor more information about managing Dynamic Transactional Templates, see [How to Send Email with Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).\n\nYou can also test your Single Sends in the [Twilio SendGrid Marketing Campaigns UI](https://mc.sendgrid.com/single-sends).',
    successStatus: 202,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
