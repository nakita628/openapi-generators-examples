import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        attributeType: z
          .enum(['text', 'user', 'number', 'single-select', 'date', 'boolean', 'multi-choice'])
          .meta({
            description: 'The type of attribute (must be one of the defined enums)',
            examples: ['single-select'],
          }),
        description: z
          .string()
          .meta({
            description: 'A description of the attribute',
            examples: ['This is a sample attribute description.'],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description: 'The label for the attribute (max 50 characters, cannot be empty)',
            examples: ['Attribute Label'],
          }),
        objectType: z
          .enum(['companies', 'deals'])
          .meta({
            description:
              'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
            examples: ['companies'],
          }),
        optionsLabels: z
          .array(z.string())
          .meta({
            description: 'Options for multi-choice or single-select attributes',
            examples: [['Option 1', 'Option 2', 'Option 3']],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .meta({
            description: 'Unique ID of the created attribute',
            examples: ['61a5cd07ca1347c82306ad07'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmAttributesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCrmAttributesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        label: z
          .string()
          .meta({ description: 'Attribute display label', examples: ['New label'] })
          .exactOptional(),
        optionsLabels: z
          .array(
            z.strictObject({
              key: z
                .string()
                .meta({ description: 'Internal option identifier', examples: ['value_1'] }),
              value: z
                .string()
                .meta({ description: 'Display label for the option', examples: ['Updated value'] }),
            }),
          )
          .meta({ description: 'Updated labels for selectable options' })
          .exactOptional(),
        objectType: z
          .enum(['companies', 'deals'])
          .meta({
            description:
              'The type of object the attribute belongs to, it cannot be updated after creation',
            examples: ['companies'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAttributesCompanies: t.procedure
    .output(
      z
        .array(
          z
            .object({
              internalName: z
                .string()
                .meta({ description: 'Internal name of the attribute', examples: ['name'] })
                .exactOptional(),
              attributeTypeName: z
                .string()
                .meta({ description: 'Type of the attribute', examples: ['text'] })
                .exactOptional(),
              label: z
                .string()
                .meta({ description: 'Display label of the attribute', examples: ['Company Name'] })
                .exactOptional(),
              attributeOptions: z
                .array(
                  z.object({
                    key: z
                      .string()
                      .meta({ examples: ['custom key'] })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({ examples: ['custom label'] })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Options for single-select or multi-choice attributes' })
                .exactOptional(),
              isRequired: z
                .boolean()
                .meta({ description: 'Whether this attribute is required', examples: [true] })
                .exactOptional(),
              isValueReadonly: z
                .boolean()
                .meta({
                  description: 'Whether this attribute value is read-only',
                  examples: [false],
                })
                .exactOptional(),
            })
            .meta({ description: 'Company attribute details' }),
        )
        .meta({ description: 'List of company attributes' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAttributesDeals: t.procedure
    .output(
      z
        .array(
          z
            .object({
              internalName: z
                .string()
                .meta({ description: 'Internal name of the attribute', examples: ['deal_name'] })
                .exactOptional(),
              attributeTypeName: z
                .string()
                .meta({ description: 'Type of the attribute', examples: ['text'] })
                .exactOptional(),
              label: z
                .string()
                .meta({ description: 'Display label of the attribute', examples: ['Deal Name'] })
                .exactOptional(),
              attributeOptions: z
                .array(
                  z.object({
                    key: z
                      .string()
                      .meta({ examples: ['custom key'] })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({ examples: ['custom label'] })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Options for single-select or multi-choice attributes' })
                .exactOptional(),
              isRequired: z
                .boolean()
                .meta({ description: 'Whether this attribute is required', examples: [true] })
                .exactOptional(),
              isValueReadonly: z
                .boolean()
                .meta({
                  description: 'Whether this attribute value is read-only',
                  examples: [false],
                })
                .exactOptional(),
            })
            .meta({ description: 'Deal attribute details' }),
        )
        .meta({ description: 'List of deal attributes' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmDeals: t.procedure
    .input(
      z.object({
        'filters[attributes.deal_name]': z.string().exactOptional(),
        'filters[attributes.deal_owner]': z.string().exactOptional(),
        'filters[attributes.deal_stage]': z.string().exactOptional(),
        'filters[attributes.pipeline]': z.string().exactOptional(),
        'filters[linkedCompaniesIds]': z.string().exactOptional(),
        'filters[linkedContactsIds]': z.string().exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(50n)
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z.array(DealSchema).meta({ description: 'List of deals' }).exactOptional(),
        })
        .meta({ description: 'List of Deals' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmDeals: t.procedure
    .input(
      z.object({
        attributes: z
          .object({})
          .meta({
            description:
              'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
            examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
          })
          .exactOptional(),
        linkedCompaniesIds: z
          .array(z.string())
          .meta({
            description: 'Company ids to be linked with deal',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'Contact ids to be linked with deal', examples: [[1, 2, 3]] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of deal', examples: ['Deal: Connect with company'] }),
      }),
    )
    .output(
      z
        .object({
          id: z
            .string()
            .meta({ description: 'Unique deal id', examples: ['61a5cd07ca1347c82306ad06'] }),
        })
        .meta({ description: 'Created deal id' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmDealsImport: t.procedure
    .output(
      z.object({
        processId: z
          .int()
          .meta({ description: 'The ID of the import process', examples: [50] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmDealsLinkUnlinkId: t.procedure
    .input(
      z.object({
        id: z.string(),
        linkCompanyIds: z
          .array(z.string())
          .meta({
            description: 'Company ids to be linked with deal',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        linkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be linked with deal',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        unlinkCompanyIds: z
          .array(z.string())
          .meta({
            description: 'Company ids to be unlinked from deal',
            examples: [
              ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
            ],
          })
          .exactOptional(),
        unlinkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be unlinked from deal',
            examples: [[4, 5, 6]],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmDealsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DealSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmDealsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCrmDealsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        attributes: z
          .object({})
          .meta({
            description:
              'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
            examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
          })
          .exactOptional(),
        linkedCompaniesIds: z
          .array(z.string())
          .meta({
            description:
              'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of deal', examples: ['Deal: Connect with client'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmFiles: t.procedure
    .input(
      z.object({
        entity: z.enum(['companies', 'deals', 'contacts']).exactOptional(),
        entityIds: z.string().exactOptional(),
        dateFrom: z.int().exactOptional(),
        dateTo: z.int().exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(50n)
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(z.array(FileDataSchema).meta({ description: 'List of files' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmFiles: t.procedure.output(FileDataSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmFilesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z
        .object({
          fileUrl: z
            .string()
            .meta({
              description: 'A unique link to download the requested file.',
              examples: ['https://storage.googleapis.com/brevo-app-crm.......-sample.pdf'],
            })
            .exactOptional(),
        })
        .meta({ description: 'Downloadable file link' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmFilesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmFilesIdData: t.procedure
    .input(z.object({ id: z.string() }))
    .output(FileDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmNotes: t.procedure
    .input(
      z.object({
        entity: z.enum(['companies', 'deals', 'contacts']).exactOptional(),
        entityIds: z.string().exactOptional(),
        dateFrom: z.int().exactOptional(),
        dateTo: z.int().exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(50n)
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(z.array(NoteSchema).meta({ description: 'List of notes' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmNotes: t.procedure
    .input(NoteDataSchema)
    .output(
      z
        .object({
          id: z
            .string()
            .meta({ description: 'Unique note Id', examples: ['61a5cd07ca1347c82306ad09'] })
            .exactOptional(),
        })
        .meta({ description: 'Created Note ID' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmNotesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmNotesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCrmNotesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        companyIds: z
          .array(z.string())
          .meta({
            description: 'Company Ids linked to a note',
            examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
          })
          .exactOptional(),
        contactIds: z
          .array(z.int())
          .meta({ description: 'Contact Ids linked to a note', examples: [[247, 1, 2]] })
          .exactOptional(),
        dealIds: z
          .array(z.string())
          .meta({
            description: 'Deal Ids linked to a note',
            examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
          })
          .exactOptional(),
        text: z
          .string()
          .min(1)
          .max(10000)
          .meta({
            description:
              'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
            examples: [
              '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
            ],
          }),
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
    .input(z.object({ pipelineID: z.string() }))
    .output(PipelinesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTasks: t.procedure
    .input(
      z.object({
        'filter[type]': z.string().exactOptional(),
        'filter[status]': z.enum(['done', 'undone']).exactOptional(),
        'filter[date]': z.enum(['overdue', 'today', 'tomorrow', 'week', 'range']).exactOptional(),
        'filter[assignTo]': z.string().exactOptional(),
        'filter[contacts]': z.string().exactOptional(),
        'filter[deals]': z.string().exactOptional(),
        'filter[companies]': z.string().exactOptional(),
        dateFrom: z.int().exactOptional(),
        dateTo: z.int().exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(50n)
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z.array(TaskSchema).meta({ description: 'List of tasks' }).exactOptional(),
        })
        .meta({ description: 'List of tasks' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmTasks: t.procedure
    .input(
      z.object({
        assignToId: z
          .string()
          .meta({
            description: 'To assign a task to a user you can use either the account email or ID.',
            examples: ['5faab4b7f195bb3c4c31e62a'],
          })
          .exactOptional(),
        companiesIds: z
          .array(z.string())
          .meta({
            description: 'Companies ids for companies a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        contactsIds: z
          .array(z.int())
          .meta({
            description: 'Contact ids for contacts linked to this task',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Task due date and time', examples: ['2021-11-01T17:44:54.668Z'] }),
        dealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        done: z
          .boolean()
          .meta({ description: 'Task marked as done', examples: [false] })
          .exactOptional(),
        duration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
            examples: [600000],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of task', examples: ['Task: Connect with client'] }),
        notes: z
          .string()
          .meta({
            description: 'Notes added to a task',
            examples: ['In communication with client for resolution of queries.'],
          })
          .exactOptional(),
        reminder: TaskReminderSchema.exactOptional(),
        taskTypeId: z
          .string()
          .meta({
            description: 'Id for type of task e.g Call / Email / Meeting etc.',
            examples: ['61a5cd07ca1347c82306ad09'],
          }),
      }),
    )
    .output(
      z
        .object({
          id: z
            .string()
            .meta({ description: 'Unique task id', examples: ['61a5cd07ca1347c82306ad06'] }),
        })
        .meta({ description: 'Task Details' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTasksId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmTasksId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCrmTasksId: t.procedure
    .input(
      z.object({
        id: z.string(),
        assignToId: z
          .string()
          .meta({
            description: 'To assign a task to a user you can use either the account email or ID.',
            examples: ['5faab4b7f195bb3c4c31e62a'],
          })
          .exactOptional(),
        companiesIds: z
          .array(z.string())
          .meta({
            description: 'Companies ids for companies a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        contactsIds: z
          .array(z.int())
          .meta({
            description: 'Contact ids for contacts linked to this task',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Task date/time', examples: ['2021-11-01T17:44:54.668Z'] })
          .exactOptional(),
        dealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        done: z
          .boolean()
          .meta({ description: 'Task marked as done', examples: [false] })
          .exactOptional(),
        duration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
            examples: [600000],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of task', examples: ['Task: Connect with client'] })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description: 'Notes added to a task',
            examples: ['In communication with client for resolution of queries.'],
          })
          .exactOptional(),
        reminder: TaskReminderSchema.exactOptional(),
        taskTypeId: z
          .string()
          .meta({
            description: 'Id for type of task e.g Call / Email / Meeting etc.',
            examples: ['61a5cd07ca1347c82306ad09'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTasktypes: t.procedure
    .output(
      z
        .array(
          z.object({
            id: z
              .string()
              .meta({ description: 'Id of task type', examples: ['61a88a2eb7a574180261234'] })
              .exactOptional(),
            title: z
              .string()
              .meta({ description: 'Title of task type', examples: ['Email'] })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of task types' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
