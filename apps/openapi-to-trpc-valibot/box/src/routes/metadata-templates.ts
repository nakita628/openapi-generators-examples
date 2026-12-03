import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        metadata_instance_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        marker: v.optional(v.string()),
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
            v.maxValue(1000n),
          ),
        ),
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
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              op: v.pipe(
                v.literal('addEnumOption'),
                v.description('The type of change to perform on the classification\nobject.'),
                v.metadata({ examples: ['addEnumOption'] }),
              ),
              fieldKey: v.pipe(
                v.literal('Box__Security__Classification__Key'),
                v.description('Defines classifications \navailable in the enterprise.'),
                v.metadata({ examples: ['Box__Security__Classification__Key'] }),
              ),
              data: v.pipe(
                v.object({
                  key: v.pipe(
                    v.string(),
                    v.description(
                      'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
                    ),
                    v.metadata({ examples: ['Sensitive'] }),
                  ),
                  staticConfig: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          classification: v.pipe(
                            v.partial(
                              v.object({
                                classificationDefinition: v.pipe(
                                  v.string(),
                                  v.description('A longer description of the classification.'),
                                  v.metadata({
                                    examples: ['Sensitive information that must not be shared.'],
                                  }),
                                ),
                                colorID: v.pipe(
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
                                  v.description(
                                    'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                  ),
                                  v.metadata({ examples: [4] }),
                                ),
                              }),
                            ),
                            v.description('Additional details for the classification.'),
                          ),
                        }),
                      ),
                      v.description('A static configuration for the classification.'),
                    ),
                  ),
                }),
                v.description('The details of the classification to add.'),
              ),
            }),
            v.description('A single classification to add to the enterprise.'),
          ),
        ),
        v.description(
          "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
        ),
      ),
    )
    .output(ClassificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdate: t.procedure
    .input(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              op: v.pipe(
                v.literal('editEnumOption'),
                v.description('The type of change to perform on the classification\nobject.'),
                v.metadata({ examples: ['editEnumOption'] }),
              ),
              fieldKey: v.pipe(
                v.literal('Box__Security__Classification__Key'),
                v.description('Defines classifications \navailable in the enterprise.'),
                v.metadata({ examples: ['Box__Security__Classification__Key'] }),
              ),
              enumOptionKey: v.pipe(
                v.string(),
                v.description('The original label of the classification to change.'),
                v.metadata({ examples: ['Sensitive'] }),
              ),
              data: v.pipe(
                v.object({
                  key: v.pipe(
                    v.string(),
                    v.description(
                      'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
                    ),
                    v.metadata({ examples: ['Very Sensitive'] }),
                  ),
                  staticConfig: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          classification: v.pipe(
                            v.partial(
                              v.object({
                                classificationDefinition: v.pipe(
                                  v.string(),
                                  v.description('A longer description of the classification.'),
                                  v.metadata({
                                    examples: ['Sensitive information that must not be shared.'],
                                  }),
                                ),
                                colorID: v.pipe(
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
                                  v.description(
                                    'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                  ),
                                  v.metadata({ examples: [4] }),
                                ),
                              }),
                            ),
                            v.description('Additional details for the classification.'),
                          ),
                        }),
                      ),
                      v.description('A static configuration for the classification.'),
                    ),
                  ),
                }),
                v.description('The details of the updated classification.'),
              ),
            }),
            v.description('A single classification to update.'),
          ),
        ),
        v.description('An array that contains one or more classifications to update.'),
      ),
    )
    .output(ClassificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }))
    .output(MetadataTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(
      v.object({
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
        body: v.pipe(
          v.array(
            v.pipe(
              v.object({
                op: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                  ),
                  v.metadata({ examples: ['addEnumOption'] }),
                ),
                data: v.optional(
                  v.pipe(
                    v.record(
                      v.string(),
                      v.intersect([
                        v.any(),
                        v.pipe(v.any(), v.metadata({ examples: ['Aaron Levie'] })),
                        v.pipe(
                          v.any(),
                          v.description(
                            'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.',
                          ),
                        ),
                      ]),
                    ),
                    v.description(
                      'The data for the operation. This will vary depending on the\noperation being performed.',
                    ),
                    v.metadata({ examples: [{ name: 'Aaron Levie' }] }),
                  ),
                ),
                fieldKey: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'For operations that affect a single field this defines the key of\nthe field that is affected.',
                    ),
                    v.metadata({ examples: ['category'] }),
                  ),
                ),
                fieldKeys: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'For operations that affect multiple fields this defines the keys\nof the fields that are affected.',
                    ),
                    v.metadata({ examples: [['category', 'name']] }),
                  ),
                ),
                enumOptionKey: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'For operations that affect a single `enum` option this defines\nthe key of the option that is affected.',
                    ),
                    v.metadata({ examples: ['option1'] }),
                  ),
                ),
                enumOptionKeys: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'For operations that affect multiple `enum` options this defines\nthe keys of the options that are affected.',
                    ),
                    v.metadata({ examples: [['option1', 'option2', 'option3']] }),
                  ),
                ),
                multiSelectOptionKey: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'For operations that affect a single multi select option this\ndefines the key of the option that is affected.',
                    ),
                    v.metadata({ examples: ['option1'] }),
                  ),
                ),
                multiSelectOptionKeys: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'For operations that affect multiple multi select options this\ndefines the keys of the options that are affected.',
                    ),
                    v.metadata({ examples: [['option1', 'option2', 'option3']] }),
                  ),
                ),
              }),
              v.description(
                'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
              ),
            ),
          ),
          v.description(
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
          ),
        ),
      }),
    )
    .output(MetadataTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesTemplateId: t.procedure
    .input(v.object({ template_id: v.string() }))
    .output(MetadataTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesGlobal: t.procedure
    .input(
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    )
    .output(MetadataTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesEnterprise: t.procedure
    .input(
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    )
    .output(MetadataTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTemplatesSchema: t.procedure
    .input(
      v.object({
        scope: v.pipe(
          v.string(),
          v.description(
            "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
          ),
          v.metadata({ examples: ['enterprise'] }),
        ),
        templateKey: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z_][-a-zA-Z0-9_]*$/), v.maxCodePoints(64)),
            v.description(
              'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
            ),
            v.metadata({ examples: ['productInfo'] }),
          ),
        ),
        displayName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The display name of the template.'),
          v.metadata({ examples: ['Product Info'] }),
        ),
        hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
          ),
          v.metadata({ examples: [true] }),
        ),
        fields: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  type: v.pipe(
                    v.picklist(['string', 'float', 'date', 'enum', 'multiSelect', 'taxonomy']),
                    v.description(
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` field to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.',
                    ),
                    v.metadata({ examples: ['string'] }),
                  ),
                  key: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description(
                      'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                    ),
                    v.metadata({ examples: ['category'] }),
                  ),
                  displayName: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                    ),
                    v.metadata({ examples: ['Category'] }),
                  ),
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(4096)),
                      v.description('A description of the field. This is not shown to the user.'),
                      v.metadata({ examples: ['The category'] }),
                    ),
                  ),
                  hidden: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  ),
                  options: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            key: v.pipe(
                              v.string(),
                              v.description(
                                'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                              ),
                              v.metadata({ examples: ['Category 1'] }),
                            ),
                          }),
                          v.description(
                            'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                          ),
                        ),
                      ),
                      v.description(
                        'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                      ),
                    ),
                  ),
                  taxonomyKey: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                      ),
                      v.metadata({ examples: ['locationTaxonomy'] }),
                    ),
                  ),
                  taxonomyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                      ),
                      v.metadata({ examples: ['05ece6d7-fec4-4d3f-bfd2-36fd4dddea97'] }),
                    ),
                  ),
                  namespace: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                      ),
                      v.metadata({ examples: ['enterprise_123456'] }),
                    ),
                  ),
                  optionsRules: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          multiSelect: v.pipe(
                            v.boolean(),
                            v.description('Whether to allow users to select multiple values.'),
                            v.metadata({ examples: [true] }),
                          ),
                          selectableLevels: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'An array of integers defining which levels of the taxonomy are\nselectable by users.',
                            ),
                            v.metadata({ examples: [[1, 2]] }),
                          ),
                        }),
                      ),
                      v.description(
                        'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                      ),
                    ),
                  ),
                }),
                v.description(
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
                ),
              ),
            ),
            v.description(
              'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
            ),
          ),
        ),
        copyInstanceOnItemCopy: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(MetadataTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTemplatesSchemaClassifications: t.procedure
    .input(
      v.object({
        scope: v.pipe(
          v.literal('enterprise'),
          v.description(
            'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
          ),
          v.metadata({ examples: ['enterprise'] }),
        ),
        templateKey: v.pipe(
          v.literal('securityClassification-6VMVochwUWo'),
          v.description('Defines the list of metadata templates.'),
          v.metadata({ examples: ['securityClassification-6VMVochwUWo'] }),
        ),
        displayName: v.pipe(
          v.literal('Classification'),
          v.description('The name of the\ntemplate as shown in web and mobile interfaces.'),
          v.metadata({ examples: ['Classification'] }),
        ),
        hidden: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if the classification template is\nhidden or available on web and mobile\ndevices.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        copyInstanceOnItemCopy: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if classifications are\ncopied along when the file or folder is\ncopied.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        fields: v.pipe(
          v.array(
            v.pipe(
              v.object({
                type: v.pipe(
                  v.literal('enum'),
                  v.description('The type of the field\nthat is always enum.'),
                  v.metadata({ examples: ['enum'] }),
                ),
                key: v.pipe(
                  v.literal('Box__Security__Classification__Key'),
                  v.description('Defines classifications \navailable in the enterprise.'),
                  v.metadata({ examples: ['Box__Security__Classification__Key'] }),
                ),
                displayName: v.pipe(
                  v.literal('Classification'),
                  v.description('A display name for the classification.'),
                  v.metadata({ examples: ['Classification'] }),
                ),
                hidden: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Determines if the classification\ntemplate is\nhidden or available on\nweb and mobile\ndevices.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                ),
                options: v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        key: v.pipe(
                          v.string(),
                          v.description(
                            'The display name and key this classification. This\nwill be show in the Box UI.',
                          ),
                          v.metadata({ examples: ['Sensitive'] }),
                        ),
                        staticConfig: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                classification: v.pipe(
                                  v.partial(
                                    v.object({
                                      classificationDefinition: v.pipe(
                                        v.string(),
                                        v.description(
                                          'A longer description of the classification.',
                                        ),
                                        v.metadata({ examples: ['Sensitive information'] }),
                                      ),
                                      colorID: v.pipe(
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
                                        v.description(
                                          'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                        ),
                                        v.metadata({ examples: [4] }),
                                      ),
                                    }),
                                  ),
                                  v.description('Additional information about the classification.'),
                                ),
                              }),
                            ),
                            v.description('Additional information about the classification.'),
                          ),
                        ),
                      }),
                      v.description('An individual classification.'),
                    ),
                  ),
                  v.description(
                    'The actual list of classifications that are present on\nthis template.',
                  ),
                ),
              }),
              v.description('The `enum` field which holds all the valid classification\nvalues.'),
            ),
          ),
          v.description(
            'The classification template requires exactly\none field, which holds\nall the valid classification values.',
          ),
        ),
      }),
    )
    .output(ClassificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptions: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        template_key: v.string(),
        field_key: v.string(),
        level: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        parent: v.optional(v.array(v.string())),
        ancestor: v.optional(v.array(v.string())),
        query: v.optional(v.string()),
        'include-total-result-count': v.optional(v.boolean()),
        'only-selectable-options': v.optional(v.boolean()),
        marker: v.optional(v.string()),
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
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomyNodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
