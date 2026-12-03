import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeType: Schema.Literals([
            'text',
            'user',
            'number',
            'single-select',
            'date',
            'boolean',
            'multi-choice',
          ]).annotate({
            description: 'The type of attribute (must be one of the defined enums)',
            jsonSchemaExamples: ['single-select'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the attribute',
              jsonSchemaExamples: ['This is a sample attribute description.'],
            }),
          ),
          label: Schema.String.annotate({
            description: 'The label for the attribute (max 50 characters, cannot be empty)',
            jsonSchemaExamples: ['Attribute Label'],
          }),
          objectType: Schema.Literals(['companies', 'deals']).annotate({
            description:
              'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
            jsonSchemaExamples: ['companies'],
          }),
          optionsLabels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Options for multi-choice or single-select attributes',
              jsonSchemaExamples: [['Option 1', 'Option 2', 'Option 3']],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'Unique ID of the created attribute',
            jsonSchemaExamples: ['61a5cd07ca1347c82306ad07'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmAttributesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmAttributesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          label: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Attribute display label',
              jsonSchemaExamples: ['New label'],
            }),
          ),
          optionsLabels: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  key: Schema.String.annotate({
                    description: 'Internal option identifier',
                    jsonSchemaExamples: ['value_1'],
                  }),
                  value: Schema.String.annotate({
                    description: 'Display label for the option',
                    jsonSchemaExamples: ['Updated value'],
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['key', 'value'].includes(key)),
                ),
              ),
            ).annotate({ description: 'Updated labels for selectable options' }),
          ),
          objectType: Schema.optionalKey(
            Schema.Literals(['companies', 'deals']).annotate({
              description:
                'The type of object the attribute belongs to, it cannot be updated after creation',
              jsonSchemaExamples: ['companies'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAttributesCompanies: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            internalName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Internal name of the attribute',
                jsonSchemaExamples: ['name'],
              }),
            ),
            attributeTypeName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Type of the attribute',
                jsonSchemaExamples: ['text'],
              }),
            ),
            label: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Display label of the attribute',
                jsonSchemaExamples: ['Company Name'],
              }),
            ),
            attributeOptions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  key: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['custom key'] }),
                  ),
                  value: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['custom label'] }),
                  ),
                }),
              ).annotate({ description: 'Options for single-select or multi-choice attributes' }),
            ),
            isRequired: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether this attribute is required',
                jsonSchemaExamples: [true],
              }),
            ),
            isValueReadonly: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether this attribute value is read-only',
                jsonSchemaExamples: [false],
              }),
            ),
          }).annotate({ description: 'Company attribute details' }),
        ).annotate({ description: 'List of company attributes' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAttributesDeals: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            internalName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Internal name of the attribute',
                jsonSchemaExamples: ['deal_name'],
              }),
            ),
            attributeTypeName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Type of the attribute',
                jsonSchemaExamples: ['text'],
              }),
            ),
            label: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Display label of the attribute',
                jsonSchemaExamples: ['Deal Name'],
              }),
            ),
            attributeOptions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  key: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['custom key'] }),
                  ),
                  value: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['custom label'] }),
                  ),
                }),
              ).annotate({ description: 'Options for single-select or multi-choice attributes' }),
            ),
            isRequired: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether this attribute is required',
                jsonSchemaExamples: [true],
              }),
            ),
            isValueReadonly: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether this attribute value is read-only',
                jsonSchemaExamples: [false],
              }),
            ),
          }).annotate({ description: 'Deal attribute details' }),
        ).annotate({ description: 'List of deal attributes' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmDeals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filters[attributes.deal_name]': Schema.optionalKey(Schema.String),
          'filters[attributes.deal_owner]': Schema.optionalKey(Schema.String),
          'filters[attributes.deal_stage]': Schema.optionalKey(Schema.String),
          'filters[attributes.pipeline]': Schema.optionalKey(Schema.String),
          'filters[linkedCompaniesIds]': Schema.optionalKey(Schema.String),
          'filters[linkedContactsIds]': Schema.optionalKey(Schema.String),
          modifiedSince: Schema.optionalKey(Schema.String),
          createdSince: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50n))),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          sortBy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.optionalKey(
            Schema.Array(DealSchema).annotate({ description: 'List of deals' }),
          ),
        }).annotate({ description: 'List of Deals' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmDeals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
              jsonSchemaExamples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
            }),
          ),
          linkedCompaniesIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Company ids to be linked with deal',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          linkedContactsIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description: 'Contact ids to be linked with deal',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Name of deal',
            jsonSchemaExamples: ['Deal: Connect with company'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'Unique deal id',
            jsonSchemaExamples: ['61a5cd07ca1347c82306ad06'],
          }),
        }).annotate({ description: 'Created deal id' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmDealsImport: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID of the import process',
              jsonSchemaExamples: [50],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmDealsLinkUnlinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          linkCompanyIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Company ids to be linked with deal',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          linkContactIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description: 'Contact ids for contacts to be linked with deal',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          unlinkCompanyIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Company ids to be unlinked from deal',
              jsonSchemaExamples: [
                ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
              ],
            }),
          ),
          unlinkContactIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description: 'Contact ids for contacts to be unlinked from deal',
              jsonSchemaExamples: [[4, 5, 6]],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmDealsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DealSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmDealsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmDealsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
              jsonSchemaExamples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
            }),
          ),
          linkedCompaniesIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          linkedContactsIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description:
                'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of deal',
              jsonSchemaExamples: ['Deal: Connect with client'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.optionalKey(Schema.Literals(['companies', 'deals', 'contacts'])),
          entityIds: Schema.optionalKey(Schema.String),
          dateFrom: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          dateTo: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50n))),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(FileDataSchema).annotate({ description: 'List of files' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmFiles: t.procedure.output(Schema.toStandardSchemaV1(FileDataSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmFilesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fileUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique link to download the requested file.',
              jsonSchemaExamples: [
                'https://storage.googleapis.com/brevo-app-crm.......-sample.pdf',
              ],
            }),
          ),
        }).annotate({ description: 'Downloadable file link' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmFilesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmFilesIdData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.optionalKey(Schema.Literals(['companies', 'deals', 'contacts'])),
          entityIds: Schema.optionalKey(Schema.String),
          dateFrom: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          dateTo: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50n))),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(NoteSchema).annotate({ description: 'List of notes' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmNotes: t.procedure
    .input(Schema.toStandardSchemaV1(NoteDataSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique note Id',
              jsonSchemaExamples: ['61a5cd07ca1347c82306ad09'],
            }),
          ),
        }).annotate({ description: 'Created Note ID' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmNotesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(NoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmNotesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmNotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          companyIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Company Ids linked to a note',
              jsonSchemaExamples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
            }),
          ),
          contactIds: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Contact Ids linked to a note',
              jsonSchemaExamples: [[247, 1, 2]],
            }),
          ),
          dealIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Deal Ids linked to a note',
              jsonSchemaExamples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
            }),
          ),
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10000, {
              expected: 'a string of at most 10000 characters',
            }),
          ).annotate({
            description:
              'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
            jsonSchemaExamples: [
              '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelineDetails: t.procedure.output(Schema.toStandardSchemaV1(PipelineSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmPipelineDetailsAll: t.procedure
    .output(Schema.toStandardSchemaV1(PipelinesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelineDetailsPipelineID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pipelineID: Schema.String })))
    .output(Schema.toStandardSchemaV1(PipelinesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[type]': Schema.optionalKey(Schema.String),
          'filter[status]': Schema.optionalKey(Schema.Literals(['done', 'undone'])),
          'filter[date]': Schema.optionalKey(
            Schema.Literals(['overdue', 'today', 'tomorrow', 'week', 'range']),
          ),
          'filter[assignTo]': Schema.optionalKey(Schema.String),
          'filter[contacts]': Schema.optionalKey(Schema.String),
          'filter[deals]': Schema.optionalKey(Schema.String),
          'filter[companies]': Schema.optionalKey(Schema.String),
          dateFrom: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          dateTo: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50n))),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          sortBy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.optionalKey(
            Schema.Array(TaskSchema).annotate({ description: 'List of tasks' }),
          ),
        }).annotate({ description: 'List of tasks' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignToId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'To assign a task to a user you can use either the account email or ID.',
              jsonSchemaExamples: ['5faab4b7f195bb3c4c31e62a'],
            }),
          ),
          companiesIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Companies ids for companies a task is linked to',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          contactsIds: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Contact ids for contacts linked to this task',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Task due date and time',
            jsonSchemaExamples: ['2021-11-01T17:44:54.668Z'],
          }),
          dealsIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Deal ids for deals a task is linked to',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          done: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Task marked as done',
              jsonSchemaExamples: [false],
            }),
          ),
          duration: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
                jsonSchemaExamples: [600000],
              }),
          ),
          name: Schema.String.annotate({
            description: 'Name of task',
            jsonSchemaExamples: ['Task: Connect with client'],
          }),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Notes added to a task',
              jsonSchemaExamples: ['In communication with client for resolution of queries.'],
            }),
          ),
          reminder: Schema.optionalKey(TaskReminderSchema),
          taskTypeId: Schema.String.annotate({
            description: 'Id for type of task e.g Call / Email / Meeting etc.',
            jsonSchemaExamples: ['61a5cd07ca1347c82306ad09'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'Unique task id',
            jsonSchemaExamples: ['61a5cd07ca1347c82306ad06'],
          }),
        }).annotate({ description: 'Task Details' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTasksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmTasksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmTasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          assignToId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'To assign a task to a user you can use either the account email or ID.',
              jsonSchemaExamples: ['5faab4b7f195bb3c4c31e62a'],
            }),
          ),
          companiesIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Companies ids for companies a task is linked to',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          contactsIds: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Contact ids for contacts linked to this task',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Task date/time',
              jsonSchemaExamples: ['2021-11-01T17:44:54.668Z'],
            }),
          ),
          dealsIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Deal ids for deals a task is linked to',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          done: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Task marked as done',
              jsonSchemaExamples: [false],
            }),
          ),
          duration: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
                jsonSchemaExamples: [600000],
              }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of task',
              jsonSchemaExamples: ['Task: Connect with client'],
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Notes added to a task',
              jsonSchemaExamples: ['In communication with client for resolution of queries.'],
            }),
          ),
          reminder: Schema.optionalKey(TaskReminderSchema),
          taskTypeId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Id for type of task e.g Call / Email / Meeting etc.',
              jsonSchemaExamples: ['61a5cd07ca1347c82306ad09'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTasktypes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Id of task type',
                jsonSchemaExamples: ['61a88a2eb7a574180261234'],
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Title of task type',
                jsonSchemaExamples: ['Email'],
              }),
            ),
          }),
        ).annotate({ description: 'List of task types' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
