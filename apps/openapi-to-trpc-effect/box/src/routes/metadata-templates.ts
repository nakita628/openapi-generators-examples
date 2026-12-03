import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ClassificationTemplateSchema,
  MetadataTaxonomyNodesSchema,
  MetadataTemplateSchema,
  MetadataTemplatesSchema,
} from '../components'

const t = initTRPC.create()

export const metadataTemplatesRouter = t.router({
  getMetadataTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metadata_instance_id: Schema.String.check(Schema.isUUID()),
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTemplatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchema: t.procedure
    .output(Schema.toStandardSchemaV1(ClassificationTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            op: Schema.Literal('addEnumOption').annotate({
              description: 'The type of change to perform on the classification\nobject.',
              jsonSchemaExamples: ['addEnumOption'],
            }),
            fieldKey: Schema.Literal('Box__Security__Classification__Key').annotate({
              description: 'Defines classifications \navailable in the enterprise.',
              jsonSchemaExamples: ['Box__Security__Classification__Key'],
            }),
            data: Schema.Struct({
              key: Schema.String.annotate({
                description:
                  'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
                jsonSchemaExamples: ['Sensitive'],
              }),
              staticConfig: Schema.optionalKey(
                Schema.Struct({
                  classification: Schema.optionalKey(
                    Schema.Struct({
                      classificationDefinition: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'A longer description of the classification.',
                          jsonSchemaExamples: ['Sensitive information that must not be shared.'],
                        }),
                      ),
                      colorID: Schema.optionalKey(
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
                            description:
                              'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                            jsonSchemaExamples: [4],
                          }),
                      ),
                    }).annotate({ description: 'Additional details for the classification.' }),
                  ),
                }).annotate({ description: 'A static configuration for the classification.' }),
              ),
            }).annotate({ description: 'The details of the classification to add.' }),
          }).annotate({ description: 'A single classification to add to the enterprise.' }),
        ).annotate({
          description:
            "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClassificationTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            op: Schema.Literal('editEnumOption').annotate({
              description: 'The type of change to perform on the classification\nobject.',
              jsonSchemaExamples: ['editEnumOption'],
            }),
            fieldKey: Schema.Literal('Box__Security__Classification__Key').annotate({
              description: 'Defines classifications \navailable in the enterprise.',
              jsonSchemaExamples: ['Box__Security__Classification__Key'],
            }),
            enumOptionKey: Schema.String.annotate({
              description: 'The original label of the classification to change.',
              jsonSchemaExamples: ['Sensitive'],
            }),
            data: Schema.Struct({
              key: Schema.String.annotate({
                description:
                  'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
                jsonSchemaExamples: ['Very Sensitive'],
              }),
              staticConfig: Schema.optionalKey(
                Schema.Struct({
                  classification: Schema.optionalKey(
                    Schema.Struct({
                      classificationDefinition: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'A longer description of the classification.',
                          jsonSchemaExamples: ['Sensitive information that must not be shared.'],
                        }),
                      ),
                      colorID: Schema.optionalKey(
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
                            description:
                              'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                            jsonSchemaExamples: [4],
                          }),
                      ),
                    }).annotate({ description: 'Additional details for the classification.' }),
                  ),
                }).annotate({ description: 'A static configuration for the classification.' }),
              ),
            }).annotate({ description: 'The details of the updated classification.' }),
          }).annotate({ description: 'A single classification to update.' }),
        ).annotate({
          description: 'An array that contains one or more classifications to update.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClassificationTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
          body: Schema.Array(
            Schema.Struct({
              op: Schema.Literals([
                'editTemplate',
                'addField',
                'reorderFields',
                'addEnumOption',
                'reorderEnumOptions',
                'reorderMultiSelectOptions',
                'addMultiSelectOption',
                'editField',
                'removeField',
                'editEnumOption',
                'removeEnumOption',
                'editMultiSelectOption',
                'removeMultiSelectOption',
              ]).annotate({
                description:
                  'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                jsonSchemaExamples: ['addEnumOption'],
              }),
              data: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Unknown.check(
                    Schema.makeFilter((input) =>
                      Schema.is(Schema.Unknown.annotate({ jsonSchemaExamples: ['Aaron Levie'] }))(
                        input,
                      ),
                    ),
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.',
                        }),
                      )(input),
                    ),
                  ),
                ).annotate({
                  description:
                    'The data for the operation. This will vary depending on the\noperation being performed.',
                  jsonSchemaExamples: [{ name: 'Aaron Levie' }],
                }),
              ),
              fieldKey: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'For operations that affect a single field this defines the key of\nthe field that is affected.',
                  jsonSchemaExamples: ['category'],
                }),
              ),
              fieldKeys: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'For operations that affect multiple fields this defines the keys\nof the fields that are affected.',
                  jsonSchemaExamples: [['category', 'name']],
                }),
              ),
              enumOptionKey: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'For operations that affect a single `enum` option this defines\nthe key of the option that is affected.',
                  jsonSchemaExamples: ['option1'],
                }),
              ),
              enumOptionKeys: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'For operations that affect multiple `enum` options this defines\nthe keys of the options that are affected.',
                  jsonSchemaExamples: [['option1', 'option2', 'option3']],
                }),
              ),
              multiSelectOptionKey: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'For operations that affect a single multi select option this\ndefines the key of the option that is affected.',
                  jsonSchemaExamples: ['option1'],
                }),
              ),
              multiSelectOptionKeys: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'For operations that affect multiple multi select options this\ndefines the keys of the options that are affected.',
                  jsonSchemaExamples: [['option1', 'option2', 'option3']],
                }),
              ),
            }).annotate({
              description:
                'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
            }),
          ).annotate({
            description:
              'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MetadataTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesGlobal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTemplatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesEnterprise: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTemplatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTemplatesSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.String.annotate({
            description:
              "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
            jsonSchemaExamples: ['enterprise'],
          }),
          templateKey: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z_][-a-zA-Z0-9_]*$/),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
              jsonSchemaExamples: ['productInfo'],
            }),
          ),
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({
            description: 'The display name of the template.',
            jsonSchemaExamples: ['Product Info'],
          }),
          hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
            jsonSchemaExamples: [true],
          }),
          fields: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.Literals([
                  'string',
                  'float',
                  'date',
                  'enum',
                  'multiSelect',
                  'taxonomy',
                ]).annotate({
                  description:
                    'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` field to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.',
                  jsonSchemaExamples: ['string'],
                }),
                key: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({
                  description:
                    'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                  jsonSchemaExamples: ['category'],
                }),
                displayName: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 4096, {
                    expected: 'a string of at most 4096 characters',
                  }),
                ).annotate({
                  description:
                    'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                  jsonSchemaExamples: ['Category'],
                }),
                description: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 4096, {
                      expected: 'a string of at most 4096 characters',
                    }),
                  ).annotate({
                    description: 'A description of the field. This is not shown to the user.',
                    jsonSchemaExamples: ['The category'],
                  }),
                ),
                hidden: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                    jsonSchemaExamples: [true],
                  }),
                ),
                options: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      key: Schema.String.annotate({
                        description:
                          'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                        jsonSchemaExamples: ['Category 1'],
                      }),
                    }).annotate({
                      description:
                        'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                    }),
                  ).annotate({
                    description:
                      'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                  }),
                ),
                taxonomyKey: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    jsonSchemaExamples: ['locationTaxonomy'],
                  }),
                ),
                taxonomyId: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    jsonSchemaExamples: ['05ece6d7-fec4-4d3f-bfd2-36fd4dddea97'],
                  }),
                ),
                namespace: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    jsonSchemaExamples: ['enterprise_123456'],
                  }),
                ),
                optionsRules: Schema.optionalKey(
                  Schema.Struct({
                    multiSelect: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether to allow users to select multiple values.',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                    selectableLevels: Schema.optionalKey(
                      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'An array of integers defining which levels of the taxonomy are\nselectable by users.',
                        jsonSchemaExamples: [[1, 2]],
                      }),
                    ),
                  }).annotate({
                    description:
                      'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                  }),
                ),
              }).annotate({
                description:
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
              }),
            ).annotate({
              description:
                'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
            }),
          ),
          copyInstanceOnItemCopy: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTemplatesSchemaClassifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literal('enterprise').annotate({
            description:
              'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
            jsonSchemaExamples: ['enterprise'],
          }),
          templateKey: Schema.Literal('securityClassification-6VMVochwUWo').annotate({
            description: 'Defines the list of metadata templates.',
            jsonSchemaExamples: ['securityClassification-6VMVochwUWo'],
          }),
          displayName: Schema.Literal('Classification').annotate({
            description: 'The name of the\ntemplate as shown in web and mobile interfaces.',
            jsonSchemaExamples: ['Classification'],
          }),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if the classification template is\nhidden or available on web and mobile\ndevices.',
              jsonSchemaExamples: [false],
            }),
          ),
          copyInstanceOnItemCopy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if classifications are\ncopied along when the file or folder is\ncopied.',
              jsonSchemaExamples: [false],
            }),
          ),
          fields: Schema.Array(
            Schema.Struct({
              type: Schema.Literal('enum').annotate({
                description: 'The type of the field\nthat is always enum.',
                jsonSchemaExamples: ['enum'],
              }),
              key: Schema.Literal('Box__Security__Classification__Key').annotate({
                description: 'Defines classifications \navailable in the enterprise.',
                jsonSchemaExamples: ['Box__Security__Classification__Key'],
              }),
              displayName: Schema.Literal('Classification').annotate({
                description: 'A display name for the classification.',
                jsonSchemaExamples: ['Classification'],
              }),
              hidden: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Determines if the classification\ntemplate is\nhidden or available on\nweb and mobile\ndevices.',
                  jsonSchemaExamples: [false],
                }),
              ),
              options: Schema.Array(
                Schema.Struct({
                  key: Schema.String.annotate({
                    description:
                      'The display name and key this classification. This\nwill be show in the Box UI.',
                    jsonSchemaExamples: ['Sensitive'],
                  }),
                  staticConfig: Schema.optionalKey(
                    Schema.Struct({
                      classification: Schema.optionalKey(
                        Schema.Struct({
                          classificationDefinition: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'A longer description of the classification.',
                              jsonSchemaExamples: ['Sensitive information'],
                            }),
                          ),
                          colorID: Schema.optionalKey(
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
                                description:
                                  'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                jsonSchemaExamples: [4],
                              }),
                          ),
                        }).annotate({
                          description: 'Additional information about the classification.',
                        }),
                      ),
                    }).annotate({
                      description: 'Additional information about the classification.',
                    }),
                  ),
                }).annotate({ description: 'An individual classification.' }),
              ).annotate({
                description:
                  'The actual list of classifications that are present on\nthis template.',
              }),
            }).annotate({
              description: 'The `enum` field which holds all the valid classification\nvalues.',
            }),
          ).annotate({
            description:
              'The classification template requires exactly\none field, which holds\nall the valid classification values.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClassificationTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          template_key: Schema.String,
          field_key: Schema.String,
          level: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          parent: Schema.optionalKey(Schema.Array(Schema.String)),
          ancestor: Schema.optionalKey(Schema.Array(Schema.String)),
          query: Schema.optionalKey(Schema.String),
          'include-total-result-count': Schema.optionalKey(Schema.Boolean),
          'only-selectable-options': Schema.optionalKey(Schema.Boolean),
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTaxonomyNodesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
