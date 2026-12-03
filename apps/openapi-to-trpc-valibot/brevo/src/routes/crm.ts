import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const crmRouter = t.router({
  postCrmAttributes: t.procedure
    .input(
      v.object({
        attributeType: v.pipe(
          v.picklist([
            'text',
            'user',
            'number',
            'single-select',
            'date',
            'boolean',
            'multi-choice',
          ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmAttributesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCrmAttributesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAttributesCompanies: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAttributesDeals: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmDeals: t.procedure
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
        limit: v.optional(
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
          50n,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmDeals: t.procedure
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
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmDealsImport: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmDealsLinkUnlinkId: t.procedure
    .input(
      v.object({
        id: v.string(),
        linkCompanyIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Company ids to be linked with deal'),
            v.metadata({
              examples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmDealsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DealSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmDealsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCrmDealsId: t.procedure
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
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmFiles: t.procedure
    .input(
      v.object({
        entity: v.optional(v.picklist(['companies', 'deals', 'contacts'])),
        entityIds: v.optional(v.string()),
        dateFrom: v.optional(v.pipe(v.number(), v.integer())),
        dateTo: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(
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
        limit: v.optional(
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
          50n,
        ),
        sort: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(v.pipe(v.array(FileDataSchema), v.description('List of files')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmFiles: t.procedure.output(FileDataSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmFilesId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmFilesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmFilesIdData: t.procedure
    .input(v.object({ id: v.string() }))
    .output(FileDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmNotes: t.procedure
    .input(
      v.object({
        entity: v.optional(v.picklist(['companies', 'deals', 'contacts'])),
        entityIds: v.optional(v.string()),
        dateFrom: v.optional(v.pipe(v.number(), v.integer())),
        dateTo: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(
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
        limit: v.optional(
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
          50n,
        ),
        sort: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(v.pipe(v.array(NoteSchema), v.description('List of notes')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmNotes: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmNotesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmNotesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCrmNotesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelineDetails: t.procedure.output(PipelineSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmPipelineDetailsAll: t.procedure.output(PipelinesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmPipelineDetailsPipelineID: t.procedure
    .input(v.object({ pipelineID: v.string() }))
    .output(PipelinesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTasks: t.procedure
    .input(
      v.object({
        'filter[type]': v.optional(v.string()),
        'filter[status]': v.optional(v.picklist(['done', 'undone'])),
        'filter[date]': v.optional(v.picklist(['overdue', 'today', 'tomorrow', 'week', 'range'])),
        'filter[assignTo]': v.optional(v.string()),
        'filter[contacts]': v.optional(v.string()),
        'filter[deals]': v.optional(v.string()),
        'filter[companies]': v.optional(v.string()),
        dateFrom: v.optional(v.pipe(v.number(), v.integer())),
        dateTo: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(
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
        limit: v.optional(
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
          50n,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmTasks: t.procedure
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
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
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
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTasksId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmTasksId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCrmTasksId: t.procedure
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
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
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
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTasktypes: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
