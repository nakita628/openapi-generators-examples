import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BatchResponseHubDbTableRowV3Schema,
  CollectionResponseWithTotalHubDbTableV3Schema,
  ColumnRequestSchema,
  HubDbTableRowBatchCloneRequestSchema,
  HubDbTableRowV3BatchUpdateRequestSchema,
  HubDbTableRowV3RequestSchema,
  HubDbTableRowV3Schema,
  HubDbTableV3RequestSchema,
  HubDbTableV3Schema,
  ImportResultSchema,
  UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema,
  VariantSchema,
} from './components'

export const contract = {
  getCmsHubdb202609Tables: oc
    .route({
      method: 'GET',
      path: '/cms/hubdb/2026-09/tables',
      tags: ['Tables'],
      summary: 'Get all published tables',
      description:
        'Returns the details for the published version of each table defined in an account, including column definitions.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        contentType: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        createdAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        isGetLocalizedSchema: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponseWithTotalHubDbTableV3Schema),
  postCmsHubdb202609Tables: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables',
      tags: ['Tables'],
      summary: 'Create a new table',
      description:
        'Creates a new draft HubDB table given a JSON schema. The table name and label should be unique for each account.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(HubDbTableV3RequestSchema)
    .output(HubDbTableV3Schema),
  getCmsHubdb202609TablesDraft: oc
    .route({
      method: 'GET',
      path: '/cms/hubdb/2026-09/tables/draft',
      tags: ['Tables'],
      summary: 'Return all draft tables',
      description:
        'Returns the details for each draft table defined in the specified account, including column definitions.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        contentType: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        createdAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        isGetLocalizedSchema: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponseWithTotalHubDbTableV3Schema),
  getCmsHubdb202609TablesTableIdOrName: oc
    .route({
      method: 'GET',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}',
      tags: ['Tables'],
      summary: 'Get details of a published table',
      description:
        "Returns the details for the published version of the specified table. This will include the definitions for the columns in the table and the number of rows in the table.\n\n**Note:** This endpoint can be accessed without any authentication if the table is set to be allowed for public access. To do so, you'll need to include the HubSpot account ID in a `portalId` query parameter.",
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        includeForeignIds: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        isGetLocalizedSchema: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(HubDbTableV3Schema),
  deleteCmsHubdb202609TablesTableIdOrName: oc
    .route({
      method: 'DELETE',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}',
      tags: ['Tables'],
      summary: 'Archive a table',
      description:
        'Archive (soft delete) an existing HubDB table. This archives both the published and draft versions.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
  getCmsHubdb202609TablesTableIdOrNameDraft: oc
    .route({
      method: 'GET',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft',
      tags: ['Tables'],
      summary: 'Get details for a draft table',
      description:
        'Get the details for the draft version of a specific HubDB table. This will include the definitions for the columns in the table and the number of rows in the table.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        includeForeignIds: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        isGetLocalizedSchema: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(HubDbTableV3Schema),
  patchCmsHubdb202609TablesTableIdOrNameDraft: oc
    .route({
      method: 'PATCH',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft',
      tags: ['Tables'],
      summary: 'Update an existing table',
      description:
        'Update an existing HubDB table. You can use this endpoint to add or remove columns to the table as well as restore an archived table. Tables updated using the endpoint will only modify the draft verion of the table. Use the `/publish` endpoint to push all the changes to the published version. To restore a table, include the query parameter `archived=true` and `"archived": false` in the json body.\n**Note:** You need to include all the columns in the input when you are adding/removing/updating a column. If you do not include an already existing column in the request, it will be deleted.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        includeForeignIds: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        isGetLocalizedSchema: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        allowChildTables: v.pipe(
          v.boolean(),
          v.description('Specifies whether child tables can be created'),
          v.metadata({ examples: [null] }),
        ),
        allowPublicApiAccess: v.pipe(
          v.boolean(),
          v.description('Specifies whether the table can be read by public without authorization'),
          v.metadata({ examples: [null] }),
        ),
        columns: v.pipe(
          v.array(ColumnRequestSchema),
          v.description('List of columns in the table'),
          v.metadata({ examples: [null] }),
        ),
        dynamicMetaTags: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
          ),
          v.metadata({ examples: [null] }),
        ),
        enableChildTablePages: v.pipe(
          v.boolean(),
          v.description('Specifies creation of multi-level dynamic pages using child tables'),
          v.metadata({ examples: [null] }),
        ),
        label: v.pipe(
          v.string(),
          v.description('Label of the table'),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the table'),
          v.metadata({ examples: [null] }),
        ),
        useForPages: v.pipe(
          v.boolean(),
          v.description('Specifies whether the table can be used for creation of dynamic pages'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(HubDbTableV3Schema),
  postCmsHubdb202609TablesTableIdOrNameDraftClone: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/clone',
      tags: ['Tables'],
      summary: 'Clone a table',
      description:
        'Clone an existing HubDB table. The `newName` and `newLabel` of the new table can be sent as JSON in the request body. This will create the cloned table as a draft.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        copyRows: v.pipe(
          v.boolean(),
          v.description('Specifies whether to copy the rows during clone'),
          v.metadata({ examples: [null] }),
        ),
        isHubspotDefined: v.pipe(
          v.boolean(),
          v.description('Indicates whether the table is defined by HubSpot.'),
          v.metadata({ examples: [null] }),
        ),
        newLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The new label for the cloned table'),
            v.metadata({ examples: [null] }),
          ),
        ),
        newName: v.optional(
          v.pipe(
            v.string(),
            v.description('The new name for the cloned table'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(HubDbTableV3Schema),
  getCmsHubdb202609TablesTableIdOrNameDraftExport: oc
    .route({
      method: 'GET',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/export',
      tags: ['Tables'],
      summary: 'Export a draft table',
      description: 'Exports the draft version of a table to CSV / EXCEL format.',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        format: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    ),
  postCmsHubdb202609TablesTableIdOrNameDraftImport: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/import',
      tags: ['Tables'],
      summary: 'Import data into draft table',
      description:
        'Import the contents of a CSV file into an existing HubDB table. The data will always be imported into the draft version of the table. Use the `/publish` endpoint to push these changes to the published version.\nThis endpoint takes a multi-part POST request. The first part will be a set of JSON-formatted options for the import and you can specify this with the name as `config`.  The second part will be the CSV file you want to import and you can specify this with the name as `file`. Refer the [overview section](https://developers.hubspot.com/docs/api/cms/hubdb#importing-tables) to check the details and format of the JSON-formatted options for the import.',
      successDescription: 'successful operation',
    })
    .input(v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(ImportResultSchema),
  postCmsHubdb202609TablesTableIdOrNameDraftPublish: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/publish',
      tags: ['Tables'],
      summary: 'Publish a table from draft',
      description:
        'Publishes the table by copying the data and table schema changes from draft version to the published version, meaning any website pages using data from the table will be updated.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        includeForeignIds: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(HubDbTableV3Schema),
  postCmsHubdb202609TablesTableIdOrNameDraftReset: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/reset',
      tags: ['Tables'],
      summary: 'Reset a draft table',
      description:
        'Replaces the data in the draft version of the table with values from the published version. Any unpublished changes in the draft will be lost after this call is made.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        includeForeignIds: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(HubDbTableV3Schema),
  getCmsHubdb202609TablesTableIdOrNameExport: oc
    .route({
      method: 'GET',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/export',
      tags: ['Tables'],
      summary: 'Export a published version of a table',
      description: 'Exports the published version of a table in a specified format.',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        format: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    ),
  getCmsHubdb202609TablesTableIdOrNameRows: oc
    .route({
      method: 'GET',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows',
      tags: ['Rows'],
      summary: 'Get rows for a table',
      description:
        'Returns a set of rows in the published version of the specified table. Row results can be filtered and sorted. Filtering and sorting options will be sent as query parameters to the API request. For example, by adding the query parameters `column1__gt=5&sort=-column1`, API returns the rows with values for column `column1` greater than 5 and in the descending order of `column1` values. Refer to the [overview section](https://developers.hubspot.com/docs/api/cms/hubdb#filtering-and-sorting-table-rows) for detailed filtering and sorting options.\n**Note:** This endpoint can be accessed without any authentication, if the table is set to be allowed for public access.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema),
  postCmsHubdb202609TablesTableIdOrNameRows: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows',
      tags: ['Rows'],
      summary: 'Add a new row to a table',
      description:
        'Add a new row to a HubDB table. New rows will be added to the draft version of the table. Use the `/publish` endpoint to push these changes to published version.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        childTableId: v.pipe(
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
          v.description('Specifies the value for the column child table id'),
          v.metadata({ examples: [null] }),
        ),
        displayIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index position for displaying the row within the table.'),
          v.metadata({ examples: [null] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        values: v.pipe(
          v.record(v.string(), VariantSchema),
          v.description('List of key value pairs with the column name and column value'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(HubDbTableRowV3Schema),
  postCmsHubdb202609TablesTableIdOrNameRowsBatchRead: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/batch/read',
      tags: ['Rows'],
      summary: 'Get a set of rows',
      description:
        'Returns rows in the published version of the specified table, given a set of row IDs.\n**Note:** This endpoint can be accessed without any authentication if the table is set to be allowed for public access.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the batch input values. Each item in the array is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema),
  getCmsHubdb202609TablesTableIdOrNameRowsDraft: oc
    .route({
      method: 'GET',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft',
      tags: ['Tables'],
      summary: 'Get rows from draft table',
      description:
        'Returns rows in the draft version of the specified table. Row results can be filtered and sorted. Filtering and sorting options will be sent as query parameters to the API request. For example, by adding the query parameters `column1__gt=5&sort=-column1`, API returns the rows with values for column `column1` greater than 5 and in the descending order of `column1` values. Refer to the [overview section](https://developers.hubspot.com/docs/api/cms/hubdb#filtering-and-sorting-table-rows) for detailed filtering and sorting options.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchClone: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/clone',
      tags: ['Rows'],
      summary: 'Clone rows in batch',
      description:
        'Clones rows in the draft version of the specified table, given a set of row ids. Maximum of 100 row ids per call.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(HubDbTableRowBatchCloneRequestSchema),
          v.description(
            'An array of HubDbTableRowBatchCloneRequest objects, each specifying the details of a row to be cloned. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreate: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/create',
      tags: ['Rows'],
      summary: 'Create rows in batch',
      description:
        'Creates rows in the draft version of the specified table, given an array of row objects. Maximum of 100 row object per call. See the overview section for more details with an example.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(HubDbTableRowV3RequestSchema),
          v.description(
            'An array of HubDbTableRowV3Request objects, each representing a row to be created. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurge: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/purge',
      tags: ['Rows'],
      summary: 'Permanently deletes rows',
      description:
        'Permanently deletes rows from the draft version of the table, given a set of row IDs. Maximum of 100 row IDs per call.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the batch input values. Each item in the array is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchRead: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/read',
      tags: ['Rows'],
      summary: 'Get a set of rows from draft table',
      description:
        'Returns rows in the draft version of the specified table, given a set of row IDs.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the batch input values. Each item in the array is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplace: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/replace',
      tags: ['Rows'],
      summary: 'Replace rows in batch in draft table',
      description:
        'Replaces multiple rows as a batch in the draft version of the table, with a maximum of 100 rows per call. See the endpoint `PUT /tables/{tableIdOrName}/rows/{rowId}/draft` for details on updating a single row.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(HubDbTableRowV3BatchUpdateRequestSchema),
          v.description(
            'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/update',
      tags: ['Rows'],
      summary: 'Update rows in batch in draft table',
      description:
        'Updates multiple rows as a batch in the draft version of the table, with a maximum of 100 rows per call. See the endpoint `PATCH /tables/{tableIdOrName}/rows/{rowId}/draft` for details on updating a single row.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(HubDbTableRowV3BatchUpdateRequestSchema),
          v.description(
            'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema),
  getCmsHubdb202609TablesTableIdOrNameRowsRowId: oc
    .route({
      method: 'GET',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}',
      tags: ['Rows'],
      summary: 'Get a table row',
      description:
        'Get a single row by ID from the published version of a table.\n**Note:** This endpoint can be accessed without any authentication, if the table is set to be allowed for public access.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(HubDbTableRowV3Schema),
  getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: oc
    .route({
      method: 'GET',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft',
      tags: ['Rows'],
      summary: 'Get a row from the draft table',
      description: "Get a single row by ID from a table's draft version.",
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(HubDbTableRowV3Schema),
  putCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: oc
    .route({
      method: 'PUT',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft',
      tags: ['Rows'],
      summary: 'Replaces an existing row',
      description:
        'Replace a single row in the draft version of a table. All column values must be specified. If a column has a value in the target table and this request doesn\'t define that value, it will be deleted.\nSee the "Create a row" endpoint for instructions on how to format the JSON row definitions.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        childTableId: v.pipe(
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
          v.description('Specifies the value for the column child table id'),
          v.metadata({ examples: [null] }),
        ),
        displayIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index position for displaying the row within the table.'),
          v.metadata({ examples: [null] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        values: v.pipe(
          v.record(v.string(), VariantSchema),
          v.description('List of key value pairs with the column name and column value'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(HubDbTableRowV3Schema),
  deleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: oc
    .route({
      method: 'DELETE',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft',
      tags: ['Rows'],
      summary: 'Permanently deletes a row',
      description: "Permanently deletes a row from a table's draft version.",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
  patchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: oc
    .route({
      method: 'PATCH',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft',
      tags: ['Rows'],
      summary: 'Updates an existing row',
      description:
        'Partially update a single row in the table\'s draft version.\nAll the column values need not be specified. Only the columns or fields that needs to be modified can be specified.\nSee the "Create a row" endpoint for instructions on how to format the JSON row definitions.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        childTableId: v.pipe(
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
          v.description('Specifies the value for the column child table id'),
          v.metadata({ examples: [null] }),
        ),
        displayIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index position for displaying the row within the table.'),
          v.metadata({ examples: [null] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        values: v.pipe(
          v.record(v.string(), VariantSchema),
          v.description('List of key value pairs with the column name and column value'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(HubDbTableRowV3Schema),
  postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftClone: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft/clone',
      tags: ['Rows'],
      summary: 'Clone a row',
      description: 'Clones a single row in the draft version of a table.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(HubDbTableRowV3Schema),
  postCmsHubdb202609TablesTableIdOrNameUnpublish: oc
    .route({
      method: 'POST',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/unpublish',
      tags: ['Tables'],
      summary: 'Unpublish a table',
      description:
        'Unpublishes the table, meaning any website pages using data from the table will not render any data.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        includeForeignIds: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(HubDbTableV3Schema),
  deleteCmsHubdb202609TablesTableIdOrNameVersionsVersionId: oc
    .route({
      method: 'DELETE',
      path: '/cms/hubdb/2026-09/tables/{tableIdOrName}/versions/{versionId}',
      tags: ['Tables'],
      summary: 'Delete a table version',
      description: 'Delete a specific version of a table',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        versionId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ pattern: '\\d+', type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
}
