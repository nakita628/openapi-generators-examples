import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      metadata_instance_id: type('string.uuid'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    type(
      type({
        op: type("'addEnumOption'").describe(
          'The type of change to perform on the classification\nobject.',
        ),
        fieldKey: type("'Box__Security__Classification__Key'").describe(
          'Defines classifications \navailable in the enterprise.',
        ),
        data: type({
          key: type('string').describe(
            'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
          ),
          'staticConfig?': type({
            'classification?': type({
              'classificationDefinition?': type('string').describe(
                'A longer description of the classification.',
              ),
              'colorID?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                ),
            }).describe('Additional details for the classification.'),
          }).describe('A static configuration for the classification.'),
        }).describe('The details of the classification to add.'),
      }).describe('A single classification to add to the enterprise.'),
    )
      .array()
      .describe(
        "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
      ),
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
  .input(type({ scope: type("'global' | 'enterprise'"), template_key: type('string') }))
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
  .input(type({ scope: type("'global' | 'enterprise'"), template_key: type('string') }))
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
  .input(type({ scope: type("'global' | 'enterprise'"), template_key: type('string') }))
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
  .input(type({ template_id: type('string') }))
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
    type({
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    type({
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    type({
      scope: type('string').describe(
        "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
      ),
      'templateKey?': type('string')
        .and(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
        ),
      displayName: type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The display name of the template.'),
      'hidden?': type('boolean').describe(
        'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
      ),
      'fields?': type(
        type({
          type: type("'string' | 'float' | 'date' | 'enum' | 'multiSelect' | 'taxonomy'").describe(
            'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` field to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.',
          ),
          key: type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe(
              'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
            ),
          displayName: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe(
              'The display name of the field as it is shown to the user in the web and\nmobile apps.',
            ),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe('A description of the field. This is not shown to the user.'),
          'hidden?': type('boolean').describe(
            'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
          ),
          'options?': type(
            type({
              key: type('string').describe(
                'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
              ),
            }).describe(
              'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
            ),
          )
            .array()
            .describe(
              'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
            ),
          'taxonomyKey?': type('string').describe(
            'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
          ),
          'taxonomyId?': type('string').describe(
            'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
          ),
          'namespace?': type('string').describe(
            'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
          ),
          'optionsRules?': type({
            'multiSelect?': type('boolean').describe(
              'Whether to allow users to select multiple values.',
            ),
            'selectableLevels?': type('number.integer[]').describe(
              'An array of integers defining which levels of the taxonomy are\nselectable by users.',
            ),
          }).describe(
            'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
          ),
        }).describe(
          'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
        ),
      )
        .array()
        .describe(
          'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
        ),
      'copyInstanceOnItemCopy?': type('boolean').describe(
        'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
      ),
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
    type({
      scope: type("'enterprise'").describe(
        'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
      ),
      templateKey: type("'securityClassification-6VMVochwUWo'").describe(
        'Defines the list of metadata templates.',
      ),
      displayName: type("'Classification'").describe(
        'The name of the\ntemplate as shown in web and mobile interfaces.',
      ),
      'hidden?': type('boolean').describe(
        'Determines if the classification template is\nhidden or available on web and mobile\ndevices.',
      ),
      'copyInstanceOnItemCopy?': type('boolean').describe(
        'Determines if classifications are\ncopied along when the file or folder is\ncopied.',
      ),
      fields: type(
        type({
          type: type("'enum'").describe('The type of the field\nthat is always enum.'),
          key: type("'Box__Security__Classification__Key'").describe(
            'Defines classifications \navailable in the enterprise.',
          ),
          displayName: type("'Classification'").describe('A display name for the classification.'),
          'hidden?': type('boolean').describe(
            'Determines if the classification\ntemplate is\nhidden or available on\nweb and mobile\ndevices.',
          ),
          options: type(
            type({
              key: type('string').describe(
                'The display name and key this classification. This\nwill be show in the Box UI.',
              ),
              'staticConfig?': type({
                'classification?': type({
                  'classificationDefinition?': type('string').describe(
                    'A longer description of the classification.',
                  ),
                  'colorID?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                    ),
                }).describe('Additional information about the classification.'),
              }).describe('Additional information about the classification.'),
            }).describe('An individual classification.'),
          )
            .array()
            .describe('The actual list of classifications that are present on\nthis template.'),
        }).describe('The `enum` field which holds all the valid classification\nvalues.'),
      )
        .array()
        .describe(
          'The classification template requires exactly\none field, which holds\nall the valid classification values.',
        ),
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
    type({
      namespace: type('string'),
      template_key: type('string'),
      field_key: type('string'),
      'level?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'parent?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ancestor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'query?': type('string'),
      'include-total-result-count?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'only-selectable-options?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(MetadataTaxonomyNodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
