import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        metadata_instance_id: z.uuid(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(MetadataTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchema: t.procedure
    .output(ClassificationTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAdd: t.procedure
    .input(
      z
        .array(
          z
            .object({
              op: z
                .literal('addEnumOption')
                .meta({
                  description: 'The type of change to perform on the classification\nobject.',
                  examples: ['addEnumOption'],
                }),
              fieldKey: z
                .literal('Box__Security__Classification__Key')
                .meta({
                  description: 'Defines classifications \navailable in the enterprise.',
                  examples: ['Box__Security__Classification__Key'],
                }),
              data: z
                .object({
                  key: z
                    .string()
                    .meta({
                      description:
                        'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
                      examples: ['Sensitive'],
                    }),
                  staticConfig: z
                    .object({
                      classification: z
                        .object({
                          classificationDefinition: z
                            .string()
                            .meta({
                              description: 'A longer description of the classification.',
                              examples: ['Sensitive information that must not be shared.'],
                            })
                            .exactOptional(),
                          colorID: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({
                              description:
                                'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                              examples: [4],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Additional details for the classification.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'A static configuration for the classification.' })
                    .exactOptional(),
                })
                .meta({ description: 'The details of the classification to add.' }),
            })
            .meta({ description: 'A single classification to add to the enterprise.' }),
        )
        .meta({
          description:
            "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
        }),
    )
    .output(ClassificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdate: t.procedure
    .input(
      z
        .array(
          z
            .object({
              op: z
                .literal('editEnumOption')
                .meta({
                  description: 'The type of change to perform on the classification\nobject.',
                  examples: ['editEnumOption'],
                }),
              fieldKey: z
                .literal('Box__Security__Classification__Key')
                .meta({
                  description: 'Defines classifications \navailable in the enterprise.',
                  examples: ['Box__Security__Classification__Key'],
                }),
              enumOptionKey: z
                .string()
                .meta({
                  description: 'The original label of the classification to change.',
                  examples: ['Sensitive'],
                }),
              data: z
                .object({
                  key: z
                    .string()
                    .meta({
                      description:
                        'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
                      examples: ['Very Sensitive'],
                    }),
                  staticConfig: z
                    .object({
                      classification: z
                        .object({
                          classificationDefinition: z
                            .string()
                            .meta({
                              description: 'A longer description of the classification.',
                              examples: ['Sensitive information that must not be shared.'],
                            })
                            .exactOptional(),
                          colorID: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({
                              description:
                                'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                              examples: [4],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Additional details for the classification.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'A static configuration for the classification.' })
                    .exactOptional(),
                })
                .meta({ description: 'The details of the updated classification.' }),
            })
            .meta({ description: 'A single classification to update.' }),
        )
        .meta({ description: 'An array that contains one or more classifications to update.' }),
    )
    .output(ClassificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }))
    .output(MetadataTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(
      z.object({
        scope: z.enum(['global', 'enterprise']),
        template_key: z.string(),
        body: z
          .array(
            z
              .object({
                op: z
                  .enum([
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
                  ])
                  .meta({
                    description:
                      'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                    examples: ['addEnumOption'],
                  }),
                data: z
                  .record(
                    z.string(),
                    z.intersection(
                      z.intersection(z.any(), z.any().meta({ examples: ['Aaron Levie'] })),
                      z
                        .any()
                        .meta({
                          description:
                            'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.',
                        }),
                    ),
                  )
                  .meta({
                    description:
                      'The data for the operation. This will vary depending on the\noperation being performed.',
                    examples: [{ name: 'Aaron Levie' }],
                  })
                  .exactOptional(),
                fieldKey: z
                  .string()
                  .meta({
                    description:
                      'For operations that affect a single field this defines the key of\nthe field that is affected.',
                    examples: ['category'],
                  })
                  .exactOptional(),
                fieldKeys: z
                  .array(z.string())
                  .meta({
                    description:
                      'For operations that affect multiple fields this defines the keys\nof the fields that are affected.',
                    examples: [['category', 'name']],
                  })
                  .exactOptional(),
                enumOptionKey: z
                  .string()
                  .meta({
                    description:
                      'For operations that affect a single `enum` option this defines\nthe key of the option that is affected.',
                    examples: ['option1'],
                  })
                  .exactOptional(),
                enumOptionKeys: z
                  .array(z.string())
                  .meta({
                    description:
                      'For operations that affect multiple `enum` options this defines\nthe keys of the options that are affected.',
                    examples: [['option1', 'option2', 'option3']],
                  })
                  .exactOptional(),
                multiSelectOptionKey: z
                  .string()
                  .meta({
                    description:
                      'For operations that affect a single multi select option this\ndefines the key of the option that is affected.',
                    examples: ['option1'],
                  })
                  .exactOptional(),
                multiSelectOptionKeys: z
                  .array(z.string())
                  .meta({
                    description:
                      'For operations that affect multiple multi select options this\ndefines the keys of the options that are affected.',
                    examples: [['option1', 'option2', 'option3']],
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
              }),
          )
          .meta({
            description:
              'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
          }),
      }),
    )
    .output(MetadataTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesTemplateId: t.procedure
    .input(z.object({ template_id: z.string() }))
    .output(MetadataTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesGlobal: t.procedure
    .input(
      z.object({
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(MetadataTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesEnterprise: t.procedure
    .input(
      z.object({
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(MetadataTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTemplatesSchema: t.procedure
    .input(
      z.object({
        scope: z
          .string()
          .meta({
            description:
              "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
            examples: ['enterprise'],
          }),
        templateKey: z
          .string()
          .regex(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
          .max(64)
          .meta({
            description:
              'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
            examples: ['productInfo'],
          })
          .exactOptional(),
        displayName: z
          .string()
          .max(4096)
          .meta({ description: 'The display name of the template.', examples: ['Product Info'] }),
        hidden: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
            examples: [true],
          })
          .exactOptional(),
        fields: z
          .array(
            z
              .object({
                type: z
                  .enum(['string', 'float', 'date', 'enum', 'multiSelect', 'taxonomy'])
                  .meta({
                    description:
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` field to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.',
                    examples: ['string'],
                  }),
                key: z
                  .string()
                  .max(256)
                  .meta({
                    description:
                      'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                    examples: ['category'],
                  }),
                displayName: z
                  .string()
                  .max(4096)
                  .meta({
                    description:
                      'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                    examples: ['Category'],
                  }),
                description: z
                  .string()
                  .max(4096)
                  .meta({
                    description: 'A description of the field. This is not shown to the user.',
                    examples: ['The category'],
                  })
                  .exactOptional(),
                hidden: z
                  .boolean()
                  .meta({
                    description:
                      'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                    examples: [true],
                  })
                  .exactOptional(),
                options: z
                  .array(
                    z
                      .object({
                        key: z
                          .string()
                          .meta({
                            description:
                              'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                            examples: ['Category 1'],
                          }),
                      })
                      .meta({
                        description:
                          'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                      }),
                  )
                  .meta({
                    description:
                      'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                  })
                  .exactOptional(),
                taxonomyKey: z
                  .string()
                  .meta({
                    description:
                      'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['locationTaxonomy'],
                  })
                  .exactOptional(),
                taxonomyId: z
                  .string()
                  .meta({
                    description:
                      'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['05ece6d7-fec4-4d3f-bfd2-36fd4dddea97'],
                  })
                  .exactOptional(),
                namespace: z
                  .string()
                  .meta({
                    description:
                      'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['enterprise_123456'],
                  })
                  .exactOptional(),
                optionsRules: z
                  .object({
                    multiSelect: z
                      .boolean()
                      .meta({
                        description: 'Whether to allow users to select multiple values.',
                        examples: [true],
                      })
                      .exactOptional(),
                    selectableLevels: z
                      .array(z.int())
                      .meta({
                        description:
                          'An array of integers defining which levels of the taxonomy are\nselectable by users.',
                        examples: [[1, 2]],
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
              }),
          )
          .meta({
            description:
              'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
          })
          .exactOptional(),
        copyInstanceOnItemCopy: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(MetadataTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTemplatesSchemaClassifications: t.procedure
    .input(
      z.object({
        scope: z
          .literal('enterprise')
          .meta({
            description:
              'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
            examples: ['enterprise'],
          }),
        templateKey: z
          .literal('securityClassification-6VMVochwUWo')
          .meta({
            description: 'Defines the list of metadata templates.',
            examples: ['securityClassification-6VMVochwUWo'],
          }),
        displayName: z
          .literal('Classification')
          .meta({
            description: 'The name of the\ntemplate as shown in web and mobile interfaces.',
            examples: ['Classification'],
          }),
        hidden: z
          .boolean()
          .meta({
            description:
              'Determines if the classification template is\nhidden or available on web and mobile\ndevices.',
            examples: [false],
          })
          .exactOptional(),
        copyInstanceOnItemCopy: z
          .boolean()
          .meta({
            description:
              'Determines if classifications are\ncopied along when the file or folder is\ncopied.',
            examples: [false],
          })
          .exactOptional(),
        fields: z
          .array(
            z
              .object({
                type: z
                  .literal('enum')
                  .meta({
                    description: 'The type of the field\nthat is always enum.',
                    examples: ['enum'],
                  }),
                key: z
                  .literal('Box__Security__Classification__Key')
                  .meta({
                    description: 'Defines classifications \navailable in the enterprise.',
                    examples: ['Box__Security__Classification__Key'],
                  }),
                displayName: z
                  .literal('Classification')
                  .meta({
                    description: 'A display name for the classification.',
                    examples: ['Classification'],
                  }),
                hidden: z
                  .boolean()
                  .meta({
                    description:
                      'Determines if the classification\ntemplate is\nhidden or available on\nweb and mobile\ndevices.',
                    examples: [false],
                  })
                  .exactOptional(),
                options: z
                  .array(
                    z
                      .object({
                        key: z
                          .string()
                          .meta({
                            description:
                              'The display name and key this classification. This\nwill be show in the Box UI.',
                            examples: ['Sensitive'],
                          }),
                        staticConfig: z
                          .object({
                            classification: z
                              .object({
                                classificationDefinition: z
                                  .string()
                                  .meta({
                                    description: 'A longer description of the classification.',
                                    examples: ['Sensitive information'],
                                  })
                                  .exactOptional(),
                                colorID: z
                                  .union([
                                    z.bigint(),
                                    z.number().int(),
                                    z.string().regex(/^-?\d+$/),
                                  ])
                                  .transform((val) => BigInt(val))
                                  .pipe(z.int64())
                                  .meta({
                                    description:
                                      'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                    examples: [4],
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'Additional information about the classification.',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Additional information about the classification.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'An individual classification.' }),
                  )
                  .meta({
                    description:
                      'The actual list of classifications that are present on\nthis template.',
                  }),
              })
              .meta({
                description: 'The `enum` field which holds all the valid classification\nvalues.',
              }),
          )
          .meta({
            description:
              'The classification template requires exactly\none field, which holds\nall the valid classification values.',
          }),
      }),
    )
    .output(ClassificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptions: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        template_key: z.string(),
        field_key: z.string(),
        level: z.array(z.int()).exactOptional(),
        parent: z.array(z.string()).exactOptional(),
        ancestor: z.array(z.string()).exactOptional(),
        query: z.string().exactOptional(),
        'include-total-result-count': z.boolean().exactOptional(),
        'only-selectable-options': z.boolean().exactOptional(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(MetadataTaxonomyNodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
