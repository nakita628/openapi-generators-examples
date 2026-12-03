import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ClassificationTemplateSchema,
  MetadataTaxonomyNodesSchema,
  MetadataTemplateSchema,
  MetadataTemplatesSchema,
} from '../components'

export const getMetadataTemplates = os
  .route({
    method: 'GET',
    path: '/metadata_templates',
    tags: ['Metadata templates'],
    summary: 'Find metadata template by instance ID',
    description:
      'Finds a metadata template by searching for the ID of an instance of the\ntemplate.',
    successDescription:
      'Returns a list containing the 1 metadata template that matches the\ninstance ID.',
  })
  .input(
    z.object({
      metadata_instance_id: z.uuid(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(MetadataTemplatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchema = os
  .route({
    method: 'GET',
    path: '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema',
    tags: ['Classifications'],
    summary: 'List all classifications',
    description:
      'Retrieves the classification metadata template and lists all the\nclassifications available to this enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
    successDescription:
      'Returns the `securityClassification` metadata template, which contains\na `Box__Security__Classification__Key` field that lists all the\nclassifications available to this enterprise.',
  })
  .output(ClassificationTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAdd = os
  .route({
    method: 'PUT',
    path: '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#add',
    tags: ['Classifications'],
    summary: 'Add classification',
    description:
      'Adds one or more new classifications to the list of classifications\navailable to the enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
    successDescription:
      'Returns the updated `securityClassification` metadata template, which\ncontains a `Box__Security__Classification__Key` field that lists all\nthe classifications available to this enterprise.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdate = os
  .route({
    method: 'PUT',
    path: '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#update',
    tags: ['Classifications'],
    summary: 'Update classification',
    description:
      'Updates the labels and descriptions of one or more classifications\navailable to the enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
    successDescription:
      'Returns the updated `securityClassification` metadata template, which\ncontains a `Box__Security__Classification__Key` field that lists all\nthe classifications available to this enterprise.',
  })
  .output(ClassificationTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataTemplatesScopeTemplateKeySchema = os
  .route({
    method: 'GET',
    path: '/metadata_templates/{scope}/{template_key}/schema',
    tags: ['Metadata templates'],
    summary: 'Get metadata template by name',
    description:
      'Retrieves a metadata template by its `scope` and `templateKey` values.\n\nTo find the `scope` and `templateKey` for a template, list all templates for\nan enterprise or globally, or list all templates applied to a file or folder.',
    successDescription: 'Returns the metadata template matching the `scope`\nand `template` name.',
  })
  .input(z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }))
  .output(MetadataTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMetadataTemplatesScopeTemplateKeySchema = os
  .route({
    method: 'PUT',
    path: '/metadata_templates/{scope}/{template_key}/schema',
    tags: ['Metadata templates'],
    summary: 'Update metadata template',
    description:
      'Updates a metadata template.\n\nThe metadata template can only be updated if the template\nalready exists.\n\nThe update is applied atomically. If any errors occur during the\napplication of the operations, the metadata template will not be changed.',
    successDescription:
      'Returns the updated metadata template, with the\ncustom template data included.',
  })
  .input(z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }))
  .output(MetadataTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMetadataTemplatesScopeTemplateKeySchema = os
  .route({
    method: 'DELETE',
    path: '/metadata_templates/{scope}/{template_key}/schema',
    tags: ['Metadata templates'],
    summary: 'Remove metadata template',
    description:
      'Delete a metadata template and its instances.\nThis deletion is permanent and can not be reversed.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when the metadata\ntemplate is successfully deleted.',
  })
  .input(z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/metadata_templates/{template_id}',
    tags: ['Metadata templates'],
    summary: 'Get metadata template by ID',
    description: 'Retrieves a metadata template by its ID.',
    successDescription: 'Returns the metadata template that matches the ID.',
  })
  .input(z.object({ template_id: z.string() }))
  .output(MetadataTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataTemplatesGlobal = os
  .route({
    method: 'GET',
    path: '/metadata_templates/global',
    tags: ['Metadata templates'],
    summary: 'List all global metadata templates',
    description:
      'Used to retrieve all generic, global metadata templates available to all\nenterprises using Box.',
    successDescription:
      'Returns all of the metadata templates available to all enterprises\nand their corresponding schema.',
  })
  .input(
    z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(MetadataTemplatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataTemplatesEnterprise = os
  .route({
    method: 'GET',
    path: '/metadata_templates/enterprise',
    tags: ['Metadata templates'],
    summary: 'List all metadata templates for enterprise',
    description:
      "Used to retrieve all metadata templates created to be used specifically within\nthe user's enterprise.",
    successDescription:
      'Returns all of the metadata templates within an enterprise\nand their corresponding schema.',
  })
  .input(
    z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(MetadataTemplatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetadataTemplatesSchema = os
  .route({
    method: 'POST',
    path: '/metadata_templates/schema',
    tags: ['Metadata templates'],
    summary: 'Create metadata template',
    description: 'Creates a new metadata template that can be applied to\nfiles and folders.',
    successStatus: 201,
    successDescription: 'The schema representing the metadata template created.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetadataTemplatesSchemaClassifications = os
  .route({
    method: 'POST',
    path: '/metadata_templates/schema#classifications',
    tags: ['Classifications'],
    summary: 'Add initial classifications',
    description:
      'When an enterprise does not yet have any classifications, this API call\ninitializes the classification template with an initial set of\nclassifications.\n\nIf an enterprise already has a classification, the template will already\nexist and instead an API call should be made to add additional\nclassifications.',
    successDescription:
      'Returns a new `securityClassification` metadata template, which\ncontains a `Box__Security__Classification__Key` field that lists all\nthe classifications available to this enterprise.',
  })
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
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptions = os
  .route({
    method: 'GET',
    path: '/metadata_templates/{namespace}/{template_key}/fields/{field_key}/options',
    tags: ['Metadata taxonomies'],
    summary: "List metadata template's options for taxonomy field",
    description:
      'Used to retrieve metadata taxonomy nodes which are available for the taxonomy field based \non its configuration and the parameters specified. \nResults are sorted in lexicographic order unless a `query` parameter is passed. \nWith a `query` parameter specified, results are sorted in order of relevance.',
    successDescription: 'Returns a list of the taxonomy nodes that match the specified parameters.',
  })
  .input(
    z.object({
      namespace: z.string(),
      template_key: z.string(),
      field_key: z.string(),
      level: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      parent: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      ancestor: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      query: z.string().exactOptional(),
      'include-total-result-count': z.stringbool().exactOptional(),
      'only-selectable-options': z.stringbool().exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(MetadataTaxonomyNodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
