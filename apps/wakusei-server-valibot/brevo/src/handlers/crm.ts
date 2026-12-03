import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DealSchema,
  FileDataSchema,
  NoteDataSchema,
  NoteSchema,
  PipelineSchema,
  PipelinesSchema,
  TaskReminderSchema,
  TaskSchema,
} from '../components'

export const postCrmAttributes = os
  .route({
    method: 'POST',
    path: '/crm/attributes',
    tags: ['Companies', 'Deals'],
    summary: 'Create a company/deal attribute',
    description:
      'Create a new custom attribute for companies or deals. The attribute label must be unique within the object type, cannot exceed 50 characters, and cannot use reserved names. For `single-select` or `multi-choice` attribute types, you must also provide the `optionsLabels` array.',
    successDescription: 'Created new attribute',
  })
  .input(
    v.object({
      attributeType: v.pipe(
        v.picklist(['text', 'user', 'number', 'single-select', 'date', 'boolean', 'multi-choice']),
        v.description('The type of attribute (must be one of the defined enums)'),
        v.metadata({ examples: ['single-select'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A description of the attribute'),
          v.metadata({ examples: ['This is a sample attribute description.'] }),
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description('The label for the attribute (max 50 characters, cannot be empty)'),
        v.metadata({ examples: ['Attribute Label'] }),
      ),
      objectType: v.pipe(
        v.picklist(['companies', 'deals']),
        v.description(
          'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
        ),
        v.metadata({ examples: ['companies'] }),
      ),
      optionsLabels: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Options for multi-choice or single-select attributes'),
          v.metadata({ examples: [['Option 1', 'Option 2', 'Option 3']] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique ID of the created attribute'),
        v.metadata({ examples: ['61a5cd07ca1347c82306ad07'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmAttributesId = os
  .route({
    method: 'DELETE',
    path: '/crm/attributes/{id}',
    tags: ['companies', 'deals'],
    summary: 'Delete an attribute',
    description:
      'Delete an existing custom attribute by its identifier. This permanently removes the attribute definition and cleans up all references to it across companies or deals. System-default and non-editable attributes cannot be deleted.',
    successStatus: 204,
    successDescription: 'Attribute deleted successfully',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmAttributesId = os
  .route({
    method: 'PATCH',
    path: '/crm/attributes/{id}',
    tags: ['companies', 'deals'],
    summary: 'Update an attribute',
    description:
      "Update an existing custom attribute''s label or options. You can rename the attribute label or modify the available options for `single-select` and `multi-choice` attribute types. System-default attributes cannot be modified except for specific editable fields.",
    successStatus: 204,
    successDescription: 'Attribute updated successfully',
  })
  .input(
    v.object({
      id: v.string(),
      label: v.optional(
        v.pipe(
          v.string(),
          v.description('Attribute display label'),
          v.metadata({ examples: ['New label'] }),
        ),
      ),
      optionsLabels: v.optional(
        v.pipe(
          v.array(
            v.strictObject({
              key: v.pipe(
                v.string(),
                v.description('Internal option identifier'),
                v.metadata({ examples: ['value_1'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Display label for the option'),
                v.metadata({ examples: ['Updated value'] }),
              ),
            }),
          ),
          v.description('Updated labels for selectable options'),
        ),
      ),
      objectType: v.optional(
        v.pipe(
          v.picklist(['companies', 'deals']),
          v.description(
            'The type of object the attribute belongs to, it cannot be updated after creation',
          ),
          v.metadata({ examples: ['companies'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmAttributesCompanies = os
  .route({
    method: 'GET',
    path: '/crm/attributes/companies',
    tags: ['Companies'],
    summary: 'Get company attributes',
    description:
      'Retrieve the list of all attributes defined for companies, including both system-default and custom attributes. Each attribute includes its label, internal name, type, required status, and available options for select-type attributes.',
    successDescription: 'Returns list of company attributes',
  })
  .output(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              internalName: v.pipe(
                v.string(),
                v.description('Internal name of the attribute'),
                v.metadata({ examples: ['name'] }),
              ),
              attributeTypeName: v.pipe(
                v.string(),
                v.description('Type of the attribute'),
                v.metadata({ examples: ['text'] }),
              ),
              label: v.pipe(
                v.string(),
                v.description('Display label of the attribute'),
                v.metadata({ examples: ['Company Name'] }),
              ),
              attributeOptions: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      key: v.pipe(v.string(), v.metadata({ examples: ['custom key'] })),
                      value: v.pipe(v.string(), v.metadata({ examples: ['custom label'] })),
                    }),
                  ),
                ),
                v.description('Options for single-select or multi-choice attributes'),
              ),
              isRequired: v.pipe(
                v.boolean(),
                v.description('Whether this attribute is required'),
                v.metadata({ examples: [true] }),
              ),
              isValueReadonly: v.pipe(
                v.boolean(),
                v.description('Whether this attribute value is read-only'),
                v.metadata({ examples: [false] }),
              ),
            }),
          ),
          v.description('Company attribute details'),
        ),
      ),
      v.description('List of company attributes'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmAttributesDeals = os
  .route({
    method: 'GET',
    path: '/crm/attributes/deals',
    tags: ['Deals'],
    summary: 'Get deal attributes',
    description:
      'Retrieve the list of all attributes defined for deals, including both system-default and custom attributes. Each attribute includes its label, internal name, type, required status, and available options for select-type attributes.',
    successDescription: 'Returns list of deal attributes',
  })
  .output(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              internalName: v.pipe(
                v.string(),
                v.description('Internal name of the attribute'),
                v.metadata({ examples: ['deal_name'] }),
              ),
              attributeTypeName: v.pipe(
                v.string(),
                v.description('Type of the attribute'),
                v.metadata({ examples: ['text'] }),
              ),
              label: v.pipe(
                v.string(),
                v.description('Display label of the attribute'),
                v.metadata({ examples: ['Deal Name'] }),
              ),
              attributeOptions: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      key: v.pipe(v.string(), v.metadata({ examples: ['custom key'] })),
                      value: v.pipe(v.string(), v.metadata({ examples: ['custom label'] })),
                    }),
                  ),
                ),
                v.description('Options for single-select or multi-choice attributes'),
              ),
              isRequired: v.pipe(
                v.boolean(),
                v.description('Whether this attribute is required'),
                v.metadata({ examples: [true] }),
              ),
              isValueReadonly: v.pipe(
                v.boolean(),
                v.description('Whether this attribute value is read-only'),
                v.metadata({ examples: [false] }),
              ),
            }),
          ),
          v.description('Deal attribute details'),
        ),
      ),
      v.description('List of deal attributes'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmDeals = os
  .route({
    method: 'GET',
    path: '/crm/deals',
    tags: ['Deals'],
    summary: 'Get all deals',
    description:
      'Retrieve a paginated list of deals with optional filtering, sorting, and search capabilities. Results can be filtered by attributes such as deal name or owner, linked companies, linked contacts, or modification/creation timestamps. Default sort order is descending by creation date.',
    successDescription: 'Returns deals list with filters',
  })
  .input(
    v.object({
      'filters[attributes.deal_name]': v.optional(v.string()),
      'filters[attributes.deal_owner]': v.optional(v.string()),
      'filters[attributes.deal_stage]': v.optional(v.string()),
      'filters[attributes.pipeline]': v.optional(v.string()),
      'filters[linkedCompaniesIds]': v.optional(v.string()),
      'filters[linkedContactsIds]': v.optional(v.string()),
      modifiedSince: v.optional(v.string()),
      createdSince: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '50',
        ),
      ),
      sort: v.optional(v.picklist(['asc', 'desc'])),
      sortBy: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.partial(v.object({ items: v.pipe(v.array(DealSchema), v.description('List of deals')) })),
      v.description('List of Deals'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmDeals = os
  .route({
    method: 'POST',
    path: '/crm/deals',
    tags: ['Deals'],
    summary: 'Create a deal',
    description:
      'Create a new deal in the CRM with the specified name, attributes, and optional associations to contacts and companies. You can assign the deal to a specific pipeline and stage by providing `pipeline` and `deal_stage` attribute IDs, which can be retrieved from the pipeline details endpoint.',
    successStatus: 201,
    successDescription: 'Created new Deal',
  })
  .input(
    v.object({
      attributes: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
          ),
          v.metadata({ examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }] }),
        ),
      ),
      linkedCompaniesIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Company ids to be linked with deal'),
          v.metadata({
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
      ),
      linkedContactsIds: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Contact ids to be linked with deal'),
          v.metadata({ examples: [[1, 2, 3]] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of deal'),
        v.metadata({ examples: ['Deal: Connect with company'] }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Unique deal id'),
          v.metadata({ examples: ['61a5cd07ca1347c82306ad06'] }),
        ),
      }),
      v.description('Created deal id'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmDealsImport = os
  .route({
    method: 'POST',
    path: '/crm/deals/import',
    tags: ['Deals'],
    summary: 'Import deals(creation and updation)',
    description: 'Import deals from a CSV file with mapping options.',
    successDescription: 'Successfully imported deals',
  })
  .output(
    v.partial(
      v.object({
        processId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the import process'),
          v.metadata({ examples: [50] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmDealsLinkUnlinkId = os
  .route({
    method: 'PATCH',
    path: '/crm/deals/link-unlink/{id}',
    tags: ['Deals'],
    summary: 'Link and Unlink a deal with contacts and companies',
    description:
      'Link or unlink contacts and companies with a specific deal in a single request. You can simultaneously link new contacts/companies and unlink existing ones by providing the respective ID arrays in the request body.',
    successStatus: 204,
    successDescription: 'Successfully linked/unlinked contacts/companies with the deal.',
  })
  .input(
    v.object({
      id: v.string(),
      linkCompanyIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Company ids to be linked with deal'),
          v.metadata({
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
      ),
      linkContactIds: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Contact ids for contacts to be linked with deal'),
          v.metadata({ examples: [[1, 2, 3]] }),
        ),
      ),
      unlinkCompanyIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Company ids to be unlinked from deal'),
          v.metadata({
            examples: [
              ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
            ],
          }),
        ),
      ),
      unlinkContactIds: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Contact ids for contacts to be unlinked from deal'),
          v.metadata({ examples: [[4, 5, 6]] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmDealsId = os
  .route({
    method: 'GET',
    path: '/crm/deals/{id}',
    tags: ['Deals'],
    summary: 'Get a deal',
    description:
      'Retrieve the full details of a single deal by its identifier, including its attributes, pipeline stage, linked contacts, and linked companies. Returns a 404 error if the deal does not exist.',
    successDescription: 'Returns the deal by id',
  })
  .input(v.object({ id: v.string() }))
  .output(DealSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmDealsId = os
  .route({
    method: 'DELETE',
    path: '/crm/deals/{id}',
    tags: ['Deals'],
    summary: 'Delete a deal',
    description:
      'Permanently delete a deal by its identifier. The requesting user must be the deal owner or have manage permission on deals; otherwise, a 403 Forbidden error is returned.',
    successStatus: 204,
    successDescription: 'Returned when item deleted',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmDealsId = os
  .route({
    method: 'PATCH',
    path: '/crm/deals/{id}',
    tags: ['Deals'],
    summary: 'Update a deal',
    description:
      "Update an existing deal''s attributes, name, linked contacts, or linked companies. Note that passing `linkedContactsIds` or `linkedCompaniesIds` replaces the entire list of associations, so omitted IDs will be removed. To move a deal to a different pipeline or stage, provide both the `pipeline` and `deal_stage` attribute IDs.",
    successStatus: 204,
    successDescription: 'Deal updated successfully',
  })
  .input(
    v.object({
      id: v.string(),
      attributes: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
          ),
          v.metadata({ examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }] }),
        ),
      ),
      linkedCompaniesIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
          ),
          v.metadata({
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
      ),
      linkedContactsIds: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description(
            'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
          ),
          v.metadata({ examples: [[1, 2, 3]] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of deal'),
          v.metadata({ examples: ['Deal: Connect with client'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmFiles = os
  .route({
    method: 'GET',
    path: '/crm/files',
    tags: ['Files'],
    summary: 'Get all files',
    description:
      'Retrieve a paginated list of CRM files with optional filtering by entity type, entity IDs, and date range. Results are sorted by creation date in descending order by default, with a default limit of 50 files per page.',
    successDescription: 'Returns files list with filters',
  })
  .input(
    v.object({
      entity: v.optional(v.picklist(['companies', 'deals', 'contacts'])),
      entityIds: v.optional(v.string()),
      dateFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      dateTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '50',
        ),
      ),
      sort: v.optional(v.picklist(['asc', 'desc'])),
    }),
  )
  .output(v.pipe(v.array(FileDataSchema), v.description('List of files')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmFiles = os
  .route({
    method: 'POST',
    path: '/crm/files',
    tags: ['Files'],
    summary: 'Upload a file',
    description:
      'Upload a file and associate it with a contact, company, or deal. The file must be sent as multipart form data with a maximum size of 10 MB. You can optionally link the file to a specific entity by providing the corresponding entity ID.',
    successStatus: 201,
    successDescription: 'Returns the created File with additional details',
  })
  .output(FileDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmFilesId = os
  .route({
    method: 'GET',
    path: '/crm/files/{id}',
    tags: ['Files'],
    summary: 'Download a file',
    description:
      'Get a temporary download URL for a CRM file by its identifier. The returned URL is valid for 5 minutes only and provides direct access to the file content.',
    successDescription: 'Returns downloadable file link. Valid for next 5 minutes only.',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.partial(
        v.object({
          fileUrl: v.pipe(
            v.string(),
            v.description('A unique link to download the requested file.'),
            v.metadata({
              examples: ['https://storage.googleapis.com/brevo-app-crm.......-sample.pdf'],
            }),
          ),
        }),
      ),
      v.description('Downloadable file link'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmFilesId = os
  .route({
    method: 'DELETE',
    path: '/crm/files/{id}',
    tags: ['Files'],
    summary: 'Delete a file',
    description:
      'Permanently delete a CRM file by its identifier. This removes the file from storage and unlinks it from any associated contacts, companies, or deals.',
    successStatus: 204,
    successDescription: 'Returned when file is deleted.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmFilesIdData = os
  .route({
    method: 'GET',
    path: '/crm/files/{id}/data',
    tags: ['Files'],
    summary: 'Get file details',
    description:
      'Retrieve the metadata and details of a specific CRM file by its identifier. This returns information such as the file name, size, type, creation date, and associated entities, but does not include the file content itself.',
    successDescription: 'Returned when file is found.',
  })
  .input(v.object({ id: v.string() }))
  .output(FileDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmNotes = os
  .route({
    method: 'GET',
    path: '/crm/notes',
    tags: ['Notes'],
    summary: 'Get all notes',
    description:
      'Retrieve a paginated list of CRM notes with optional filtering by entity type, entity IDs, and date range. Results are sorted by creation date in descending order by default, with a default limit of 50 notes per page.',
    successDescription: 'Returns notes list with filters',
  })
  .input(
    v.object({
      entity: v.optional(v.picklist(['companies', 'deals', 'contacts'])),
      entityIds: v.optional(v.string()),
      dateFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      dateTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '50',
        ),
      ),
      sort: v.optional(v.picklist(['asc', 'desc'])),
    }),
  )
  .output(v.pipe(v.array(NoteSchema), v.description('List of notes')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmNotes = os
  .route({
    method: 'POST',
    path: '/crm/notes',
    tags: ['Notes'],
    summary: 'Create a note',
    description:
      'Create a new CRM note and optionally associate it with contacts, companies, or deals. The note text content is required, and you can link the note to multiple entities simultaneously during creation.',
    successDescription: 'Created new note',
  })
  .input(NoteDataSchema)
  .output(
    v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('Unique note Id'),
            v.metadata({ examples: ['61a5cd07ca1347c82306ad09'] }),
          ),
        }),
      ),
      v.description('Created Note ID'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmNotesId = os
  .route({
    method: 'GET',
    path: '/crm/notes/{id}',
    tags: ['Notes'],
    summary: 'Get a note',
    description:
      "Retrieve the full details of a single CRM note by its identifier. The response includes the note''s text content, creation date, author, and any associated contacts, companies, or deals.",
    successDescription: 'Returns the Note by id',
  })
  .input(v.object({ id: v.string() }))
  .output(NoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmNotesId = os
  .route({
    method: 'DELETE',
    path: '/crm/notes/{id}',
    tags: ['Notes'],
    summary: 'Delete a note',
    description:
      'Permanently delete a CRM note by its identifier. This removes the note and unlinks it from any associated contacts, companies, or deals.',
    successStatus: 204,
    successDescription: 'Returned when item deleted',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmNotesId = os
  .route({
    method: 'PATCH',
    path: '/crm/notes/{id}',
    tags: ['Notes'],
    summary: 'Update a note',
    description:
      "Update an existing CRM note''s text content and its associations with contacts, companies, or deals. You can modify the note text, change the pinned status, or update the linked entities.",
    successStatus: 204,
    successDescription: 'Note updated successfully',
  })
  .input(
    v.object({
      id: v.string(),
      companyIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Company Ids linked to a note'),
          v.metadata({ examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']] }),
        ),
      ),
      contactIds: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('Contact Ids linked to a note'),
          v.metadata({ examples: [[247, 1, 2]] }),
        ),
      ),
      dealIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Deal Ids linked to a note'),
          v.metadata({ examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']] }),
        ),
      ),
      text: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
        v.description(
          'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
        ),
        v.metadata({
          examples: [
            '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
          ],
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPipelineDetails = os
  .route({
    method: 'GET',
    path: '/crm/pipeline/details',
    tags: ['Deals'],
    summary: 'Get pipeline stages',
    description: 'This endpoint is deprecated. Prefer /crm/pipeline/details/{pipelineID} instead.',
    deprecated: true,
    successDescription: 'Returns list of pipeline stages',
  })
  .output(PipelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPipelineDetailsAll = os
  .route({
    method: 'GET',
    path: '/crm/pipeline/details/all',
    tags: ['Deals'],
    summary: 'Get all pipelines',
    description:
      "Retrieve the list of all deal pipelines configured for your account, including each pipeline''s stages and settings. If no pipelines have been configured yet, a default pipeline is automatically created and returned.",
    successDescription: 'Returns list of pipelines and their details',
  })
  .output(PipelinesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPipelineDetailsPipelineID = os
  .route({
    method: 'GET',
    path: '/crm/pipeline/details/{pipelineID}',
    tags: ['Deals'],
    summary: 'Get a pipeline',
    description:
      'Retrieve the details of a specific deal pipeline by its identifier, including its stages, stage ordering, and configuration. Use this endpoint to obtain the pipeline and stage IDs needed when creating or updating deals.',
    successDescription: 'Returns pipeline and its details',
  })
  .input(v.object({ pipelineID: v.string() }))
  .output(PipelinesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmTasks = os
  .route({
    method: 'GET',
    path: '/crm/tasks',
    tags: ['Tasks'],
    summary: 'Get all tasks',
    description:
      'Retrieve a paginated list of CRM tasks with optional filtering by task type, status, date range, assignee, and linked entities (contacts, deals, companies). Results are sorted by creation date in descending order by default, with a default limit of 50 tasks per page.',
    successDescription: 'Returns task list with filters',
  })
  .input(
    v.object({
      'filter[type]': v.optional(v.string()),
      'filter[status]': v.optional(v.picklist(['done', 'undone'])),
      'filter[date]': v.optional(v.picklist(['overdue', 'today', 'tomorrow', 'week', 'range'])),
      'filter[assignTo]': v.optional(v.string()),
      'filter[contacts]': v.optional(v.string()),
      'filter[deals]': v.optional(v.string()),
      'filter[companies]': v.optional(v.string()),
      dateFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      dateTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '50',
        ),
      ),
      sort: v.optional(v.picklist(['asc', 'desc'])),
      sortBy: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.partial(v.object({ items: v.pipe(v.array(TaskSchema), v.description('List of tasks')) })),
      v.description('List of tasks'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmTasks = os
  .route({
    method: 'POST',
    path: '/crm/tasks',
    tags: ['Tasks'],
    summary: 'Create a task',
    description:
      'Create a new CRM task with the specified name, type, due date, and optional associations to contacts, companies, or deals. A task requires a name, task type ID, and due date at minimum. You can also set a duration, notes, a reminder, and assign the task to a specific user.',
    successStatus: 201,
    successDescription: 'Created new task',
  })
  .input(
    v.object({
      assignToId: v.optional(
        v.pipe(
          v.string(),
          v.description('To assign a task to a user you can use either the account email or ID.'),
          v.metadata({ examples: ['5faab4b7f195bb3c4c31e62a'] }),
        ),
      ),
      companiesIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Companies ids for companies a task is linked to'),
          v.metadata({
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
      ),
      contactsIds: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('Contact ids for contacts linked to this task'),
          v.metadata({ examples: [[1, 2, 3]] }),
        ),
      ),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Task due date and time'),
        v.metadata({ examples: ['2021-11-01T17:44:54.668Z'] }),
      ),
      dealsIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Deal ids for deals a task is linked to'),
          v.metadata({
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
      ),
      done: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Task marked as done'),
          v.metadata({ examples: [false] }),
        ),
      ),
      duration: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('Duration of task in milliseconds [1 minute = 60000 ms]'),
          v.metadata({ examples: [600000] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of task'),
        v.metadata({ examples: ['Task: Connect with client'] }),
      ),
      notes: v.optional(
        v.pipe(
          v.string(),
          v.description('Notes added to a task'),
          v.metadata({ examples: ['In communication with client for resolution of queries.'] }),
        ),
      ),
      reminder: v.optional(TaskReminderSchema),
      taskTypeId: v.pipe(
        v.string(),
        v.description('Id for type of task e.g Call / Email / Meeting etc.'),
        v.metadata({ examples: ['61a5cd07ca1347c82306ad09'] }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Unique task id'),
          v.metadata({ examples: ['61a5cd07ca1347c82306ad06'] }),
        ),
      }),
      v.description('Task Details'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmTasksId = os
  .route({
    method: 'GET',
    path: '/crm/tasks/{id}',
    tags: ['Tasks'],
    summary: 'Get a task',
    description:
      "Retrieve the full details of a single CRM task by its identifier. The response includes the task''s name, type, status, due date, duration, notes, assignee, reminder settings, and linked contacts, companies, or deals.",
    successDescription: 'Returns the Task by id',
  })
  .input(v.object({ id: v.string() }))
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmTasksId = os
  .route({
    method: 'DELETE',
    path: '/crm/tasks/{id}',
    tags: ['Tasks'],
    summary: 'Delete a task',
    description:
      'Permanently delete a CRM task by its identifier. This removes the task and cancels any associated reminders. The requesting user must be the task assignee or have manage permission on tasks.',
    successStatus: 204,
    successDescription: 'Returned when item deleted',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmTasksId = os
  .route({
    method: 'PATCH',
    path: '/crm/tasks/{id}',
    tags: ['Tasks'],
    summary: 'Update a task',
    description:
      "Update an existing CRM task''s properties such as name, type, due date, status, duration, notes, assignee, reminder, or linked entities. Only the fields provided in the request body will be updated; omitted fields remain unchanged.",
    successStatus: 204,
    successDescription: 'Task updated successfully',
  })
  .input(
    v.object({
      id: v.string(),
      assignToId: v.optional(
        v.pipe(
          v.string(),
          v.description('To assign a task to a user you can use either the account email or ID.'),
          v.metadata({ examples: ['5faab4b7f195bb3c4c31e62a'] }),
        ),
      ),
      companiesIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Companies ids for companies a task is linked to'),
          v.metadata({
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
      ),
      contactsIds: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('Contact ids for contacts linked to this task'),
          v.metadata({ examples: [[1, 2, 3]] }),
        ),
      ),
      date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Task date/time'),
          v.metadata({ examples: ['2021-11-01T17:44:54.668Z'] }),
        ),
      ),
      dealsIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Deal ids for deals a task is linked to'),
          v.metadata({
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
      ),
      done: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Task marked as done'),
          v.metadata({ examples: [false] }),
        ),
      ),
      duration: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Duration of task in milliseconds [1 minute = 60000 ms]'),
          v.metadata({ examples: [600000] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of task'),
          v.metadata({ examples: ['Task: Connect with client'] }),
        ),
      ),
      notes: v.optional(
        v.pipe(
          v.string(),
          v.description('Notes added to a task'),
          v.metadata({ examples: ['In communication with client for resolution of queries.'] }),
        ),
      ),
      reminder: v.optional(TaskReminderSchema),
      taskTypeId: v.optional(
        v.pipe(
          v.string(),
          v.description('Id for type of task e.g Call / Email / Meeting etc.'),
          v.metadata({ examples: ['61a5cd07ca1347c82306ad09'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmTasktypes = os
  .route({
    method: 'GET',
    path: '/crm/tasktypes',
    tags: ['Tasks'],
    summary: 'Get all task types',
    description:
      'Retrieve the list of all available task types, such as Email, Call, Meeting, Todo, Lunch, Deadline, and LinkedIn. If no task types exist yet, the default set is automatically created and returned. Use the task type ID when creating or updating tasks.',
    successDescription: 'Returns all the Task types',
  })
  .output(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('Id of task type'),
              v.metadata({ examples: ['61a88a2eb7a574180261234'] }),
            ),
            title: v.pipe(
              v.string(),
              v.description('Title of task type'),
              v.metadata({ examples: ['Email'] }),
            ),
          }),
        ),
      ),
      v.description('List of task types'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
