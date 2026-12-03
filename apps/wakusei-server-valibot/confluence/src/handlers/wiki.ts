import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountIdEmailRecordArraySchema,
  AccountIdEmailRecordSchema,
  AsyncContentBodyArraySchema,
  AsyncContentBodySchema,
  AsyncIdArraySchema,
  AsyncIdSchema,
  AuditRecordArraySchema,
  AuditRecordCreateSchema,
  AuditRecordSchema,
  AvailableContentStatesSchema,
  BlueprintTemplateArraySchema,
  BulkContentBodyConversionInputSchema,
  BulkUserLookupArraySchema,
  ContainerSchema,
  ContentArraySchema,
  ContentBodyCreateSchema,
  ContentBodySchema,
  ContentChildrenSchema,
  ContentIdSchema,
  ContentLookAndFeelSchema,
  ContentRestrictionArraySchema,
  ContentRestrictionSchema,
  ContentSchema,
  ContentStateResponseSchema,
  ContentStateSchema,
  ContentStateSettingsSchema,
  ContentTemplateArraySchema,
  ContentTemplateCreateSchema,
  ContentTemplateSchema,
  ContentTemplateUpdateSchema,
  CopyPageHierarchyTitleOptionsSchema,
  CopyPageRequestDestinationSchema,
  GenericLinksSchema,
  GroupArrayWithLinksSchema,
  GroupNameSchema,
  GroupSchema,
  HeaderLookAndFeelSchema,
  HorizontalHeaderLookAndFeelSchema,
  LabelArraySchema,
  LabelDetailsSchema,
  LongTaskSchema,
  LongTaskStatusArraySchema,
  LongTaskStatusWithLinksSchema,
  LookAndFeelSelectionSchema,
  LookAndFeelSettingsSchema,
  LookAndFeelWithLinksSchema,
  MacroInstanceSchema,
  MenusLookAndFeelSchema,
  PermissionCheckResponseSchema,
  PermissionSubjectSchema,
  PermissionSubjectWithGroupIdSchema,
  RelationArraySchema,
  RelationSchema,
  RetentionPeriodSchema,
  SearchPageResponseSearchResultSchema,
  SpaceCreateSchema,
  SpaceDescriptionCreateSchema,
  SpacePermissionV2Schema,
  SpaceSchema,
  SpaceSettingsSchema,
  SpaceWatchArraySchema,
  SystemInfoEntitySchema,
  ThemeArraySchema,
  ThemeSchema,
  UserAnonymousSchema,
  UserArraySchema,
  UserPropertyKeyArraySchema,
  UserPropertySchema,
  UserSchema,
  UserWatchSchema,
  VersionSchema,
  WatchArraySchema,
} from '../components'

export const getWikiRestApiAudit = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/audit',
    tags: ['Audit'],
    summary: 'Get audit records',
    description:
      "Returns all records in the audit log, optionally for a certain date range.\nThis contains information about events like space exports, group membership\nchanges, app installations, etc. For more information, see\n[Audit log](https://confluence.atlassian.com/confcloud/audit-log-802164269.html)\nin the Confluence administrator's guide.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
    successDescription: 'Returned if the requested records are returned.',
  })
  .input(
    v.object({
      startDate: v.optional(v.string()),
      endDate: v.optional(v.string()),
      searchString: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
    }),
  )
  .output(AuditRecordArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiAudit = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/audit',
    tags: ['Audit'],
    summary: 'Create audit record',
    description:
      "Creates a record in the audit log.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
    successDescription: 'Returned if the record is created in the audit log.',
  })
  .input(AuditRecordCreateSchema)
  .output(AuditRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiAuditExport = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/audit/export',
    tags: ['Audit'],
    summary: 'Export audit records',
    description:
      "Exports audit records as a CSV file or ZIP file.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
    successDescription: 'Returned if the requested export of the audit records is returned.',
  })
  .input(
    v.object({
      startDate: v.optional(v.string()),
      endDate: v.optional(v.string()),
      searchString: v.optional(v.string()),
      format: v.optional(v.optional(v.picklist(['csv', 'zip']), 'csv')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiAuditRetention = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/audit/retention',
    tags: ['Audit'],
    summary: 'Get retention period',
    description:
      "Returns the retention period for records in the audit log. The retention\nperiod is how long an audit record is kept for, from creation date until\nit is deleted.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
    successDescription: 'Returned if the requested retention period is returned.',
  })
  .output(RetentionPeriodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiAuditRetention = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/audit/retention',
    tags: ['Audit'],
    summary: 'Set retention period',
    description:
      "Sets the retention period for records in the audit log. The retention period\ncan be set to a maximum of 1 year.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
    successDescription: 'Returned if the retention period is updated.',
  })
  .input(RetentionPeriodSchema)
  .output(RetentionPeriodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiAuditSince = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/audit/since',
    tags: ['Audit'],
    summary: 'Get audit records for time period',
    description:
      "Returns records from the audit log, for a time period back from the current\ndate. For example, you can use this method to get the last 3 months of records.\n\nThis contains information about events like space exports, group membership\nchanges, app installations, etc. For more information, see\n[Audit log](https://confluence.atlassian.com/confcloud/audit-log-802164269.html)\nin the Confluence administrator's guide.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
    successDescription: 'Returned if the requested records are returned.',
  })
  .input(
    v.object({
      number: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '3',
        ),
      ),
      units: v.optional(
        v.optional(
          v.picklist([
            'NANOS',
            'MICROS',
            'MILLIS',
            'SECONDS',
            'MINUTES',
            'HOURS',
            'HALF_DAYS',
            'DAYS',
            'WEEKS',
            'MONTHS',
            'YEARS',
            'DECADES',
            'CENTURIES',
          ]),
          'MONTHS',
        ),
      ),
      searchString: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
    }),
  )
  .output(AuditRecordArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiContentArchive = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/content/archive',
    tags: ['Content'],
    summary: 'Archive pages',
    description:
      "Archives a list of pages. The pages to be archived are specified as a list of content IDs.\nThis API accepts the archival request and returns a task ID.\nThe archival process happens asynchronously.\nUse the /longtask/<taskId> REST API to get the copy task status.\n\nEach content ID needs to resolve to page objects that are not already in an archived state.\nThe content IDs need not belong to the same space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Archive' permission for each of the pages in the corresponding space it belongs to.",
    successStatus: 202,
    successDescription: 'Returned if the archive request has been submitted.',
  })
  .input(
    v.partial(
      v.object({
        pages: v.array(
          v.object({
            id: v.pipe(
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
              v.description('The `id` of the page to be archived.'),
            ),
          }),
        ),
      }),
    ),
  )
  .output(LongTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiContentBlueprintInstanceDraftId = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/content/blueprint/instance/{draftId}',
    tags: ['Content'],
    summary: 'Publish legacy draft',
    description:
      "Publishes a legacy draft of a page created from a blueprint. Legacy drafts\nwill eventually be removed in favor of shared drafts. For now, this method\nworks the same as [Publish shared draft](#api-content-blueprint-instance-draftId-put).\n\nBy default, the following objects are expanded: `body.storage`, `history`, `space`, `version`, `ancestors`.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the draft and 'Add' permission for the space that\nthe content will be created in.",
    successDescription: 'Returned if the draft was successfully published.',
  })
  .input(
    v.object({
      draftId: v.string(),
      status: v.optional(v.optional(v.string(), 'draft')),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      version: v.pipe(
        v.looseObject({
          number: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The version number. Set this to `1`.'),
          ),
        }),
        v.description('The version for the new content.'),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
        ),
      ),
      type: v.pipe(v.literal('page'), v.description('The type of content. Set this to `page`.')),
      space: v.optional(
        v.pipe(
          v.looseObject({ key: v.pipe(v.string(), v.description('The key of the space')) }),
          v.description('The space for the content.'),
        ),
      ),
      ancestors: v.optional(
        v.pipe(
          v.nullable(
            v.array(
              v.object({
                id: v.pipe(v.string(), v.description('The content ID of the ancestor.')),
              }),
            ),
          ),
          v.description(
            'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
          ),
        ),
      ),
    }),
  )
  .output(ContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiContentBlueprintInstanceDraftId = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/content/blueprint/instance/{draftId}',
    tags: ['Content'],
    summary: 'Publish shared draft',
    description:
      "Publishes a shared draft of a page created from a blueprint.\n\nBy default, the following objects are expanded: `body.storage`, `history`, `space`, `version`, `ancestors`.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the draft and 'Add' permission for the space that\nthe content will be created in.",
    successDescription: 'Returned if the draft was successfully published.',
  })
  .input(
    v.object({
      draftId: v.string(),
      status: v.optional(v.optional(v.string(), 'draft')),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      version: v.pipe(
        v.looseObject({
          number: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The version number. Set this to `1`.'),
          ),
        }),
        v.description('The version for the new content.'),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
        ),
      ),
      type: v.pipe(v.literal('page'), v.description('The type of content. Set this to `page`.')),
      space: v.optional(
        v.pipe(
          v.looseObject({ key: v.pipe(v.string(), v.description('The key of the space')) }),
          v.description('The space for the content.'),
        ),
      ),
      ancestors: v.optional(
        v.pipe(
          v.nullable(
            v.array(
              v.object({
                id: v.pipe(v.string(), v.description('The content ID of the ancestor.')),
              }),
            ),
          ),
          v.description(
            'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
          ),
        ),
      ),
    }),
  )
  .output(ContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentSearch = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/search',
    tags: ['Content'],
    summary: 'Search content by CQL',
    description:
      'Returns the list of content that matches a Confluence Query Language\n(CQL) query. For information on CQL, see:\n[Advanced searching using CQL](https://developer.atlassian.com/cloud/confluence/advanced-searching-using-cql/).\n\nExample initial call:\n```\n/wiki/rest/api/content/search?cql=type=page&limit=25\n```\n\nExample response:\n```\n{\n  "results": [\n    { ... },\n    { ... },\n    ...\n    { ... }\n  ],\n  "limit": 25,\n  "size": 25,\n  ...\n  "_links": {\n    "base": "<url>",\n    "context": "<url>",\n    "next": "/rest/api/content/search?cql=type=page&limit=25&cursor=raNDoMsTRiNg",\n    "self": "<url>"\n  }\n}\n```\n\nWhen additional results are available, returns `next` and `prev` URLs to retrieve them in subsequent calls. The URLs each contain a cursor that points to the appropriate set of results. Use `limit` to specify the number of results returned in each call.\nExample subsequent call (taken from example response):\n```\n/wiki/rest/api/content/search?cql=type=page&limit=25&cursor=raNDoMsTRiNg\n```\nThe response to this will have a `prev` URL similar to the `next` in the example response.\n\nIf the expand query parameter is used with the `body.export_view` and/or `body.styled_view` properties, then the query limit parameter will be restricted to a maximum value of 25.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site (\'Can use\' global permission).\nOnly content that the user has permission to view will be returned.',
    successDescription: 'Returned if the requested list of content is returned.',
  })
  .input(
    v.object({
      cql: v.string(),
      cqlcontext: v.optional(v.string()),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(ContentArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiContentIdPageTree = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/content/{id}/pageTree',
    tags: ['Experimental'],
    summary: 'Delete page tree',
    description:
      'Moves a pagetree rooted at a page to the space\'s trash:\n\n- If the content\'s type is `page` and its status is `current`, it will be trashed including\nall its descendants.\n- For every other combination of content type and status, this API is not supported.\n\nThis API accepts the pageTree delete request and returns a task ID.\nThe delete process happens asynchronously.\n\n Response example:\n <pre><code>\n {\n      "id" : "1180606",\n      "links" : {\n           "status" : "/rest/api/longtask/1180606"\n      }\n }\n </code></pre>\n Use the `/longtask/<taskId>` REST API to get the copy task status.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n\'Delete\' permission for the space that the content is in.',
    successStatus: 202,
    successDescription:
      'Returned if the request to trash content and all its current page descendants, is successfully accepted.',
  })
  .input(v.object({ id: v.string() }))
  .output(LongTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiContentPageIdMovePositionTargetId = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/content/{pageId}/move/{position}/{targetId}',
    tags: ['Content - children and descendants'],
    summary: 'Move a page to a new location relative to a target page',
    description:
      'Move a page to a new location relative to a target page:\n\n* `before` - move the page under the same parent as the target, before the target in the list of children\n* `after` - move the page under the same parent as the target, after the target in the list of children\n* `append` - move the page to be a child of the target\n\nCaution: This API can move pages to the top level of a space. Top-level pages are difficult to find in the UI\nbecause they do not show up in the page tree display. To avoid this, never use `before` or `after` positions\nwhen the `targetId` is a top-level page.',
    successDescription: 'Page was successfully moved',
  })
  .input(
    v.object({
      pageId: v.string(),
      position: v.picklist(['before', 'after', 'append']),
      targetId: v.string(),
    }),
  )
  .output(v.partial(v.object({ pageId: ContentIdSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiContentIdChildAttachment = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/content/{id}/child/attachment',
    tags: ['Content - attachments'],
    summary: 'Create attachment',
    description:
      "Adds an attachment to a piece of content. This method only adds a new\nattachment. If you want to update an existing attachment, use\n[Create or update attachments](#api-content-id-child-attachment-put).\n\nNote, you must set a `X-Atlassian-Token: nocheck` header on the request\nfor this method, otherwise it will be blocked. This protects against XSRF\nattacks, which is necessary as this method accepts multipart/form-data.\n\nThe media type 'multipart/form-data' is defined in [RFC 7578](https://www.ietf.org/rfc/rfc7578.txt).\nMost client libraries have classes that make it easier to implement\nmultipart posts, like the [MultipartEntityBuilder](https://hc.apache.org/httpcomponents-client-5.1.x/current/httpclient5/apidocs/)\nJava class provided by Apache HTTP Components.\n\nNote, according to [RFC 7578](https://tools.ietf.org/html/rfc7578#section-4.5),\nin the case where the form data is text,\nthe charset parameter for the \"text/plain\" Content-Type may be used to\nindicate the character encoding used in that part. In the case of this\nAPI endpoint, the `comment` body parameter should be sent with `type=text/plain`\nand `charset=utf-8` values. This will force the charset to be UTF-8.\n\nExample: This curl command attaches a file ('example.txt') to a container\n(id='123') with a comment and `minorEdits`=true.\n\n``` bash\ncurl -D- \\\n  -u admin:admin \\\n  -X POST \\\n  -H 'X-Atlassian-Token: nocheck' \\\n  -F 'file=@\"example.txt\"' \\\n  -F 'minorEdit=\"true\"' \\\n  -F 'comment=\"Example attachment comment\"; type=text/plain; charset=utf-8' \\\n  https://myhost/wiki/rest/api/content/123/child/attachment\n```\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.",
    successDescription: 'Returned if the attachments were added to the content.',
  })
  .input(
    v.object({
      id: v.string(),
      status: v.optional(v.optional(v.picklist(['current', 'draft']), 'current')),
    }),
  )
  .output(ContentArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiContentIdChildAttachment = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/content/{id}/child/attachment',
    tags: ['Content - attachments'],
    summary: 'Create or update attachment',
    description:
      "Adds an attachment to a piece of content. If the attachment already exists\nfor the content, then the attachment is updated (i.e. a new version of the\nattachment is created).\n\nNote, you must set a `X-Atlassian-Token: nocheck` header on the request\nfor this method, otherwise it will be blocked. This protects against XSRF\nattacks, which is necessary as this method accepts multipart/form-data.\n\nThe media type 'multipart/form-data' is defined in [RFC 7578](https://www.ietf.org/rfc/rfc7578.txt).\nMost client libraries have classes that make it easier to implement\nmultipart posts, like the [MultipartEntityBuilder](https://hc.apache.org/httpcomponents-client-5.1.x/current/httpclient5/apidocs/)\nJava class provided by Apache HTTP Components.\n\nNote, according to [RFC 7578](https://tools.ietf.org/html/rfc7578#section-4.5),\nin the case where the form data is text,\nthe charset parameter for the \"text/plain\" Content-Type may be used to\nindicate the character encoding used in that part. In the case of this\nAPI endpoint, the `comment` body parameter should be sent with `type=text/plain`\nand `charset=utf-8` values. This will force the charset to be UTF-8.\n\nExample: This curl command attaches a file ('example.txt') to a piece of\ncontent (id='123') with a comment and `minorEdits`=true. If the 'example.txt'\nfile already exists, it will update it with a new version of the attachment.\n\n``` bash\ncurl -D- \\\n  -u admin:admin \\\n  -X PUT \\\n  -H 'X-Atlassian-Token: nocheck' \\\n  -F 'file=@\"example.txt\"' \\\n  -F 'minorEdit=\"true\"' \\\n  -F 'comment=\"Example attachment comment\"; type=text/plain; charset=utf-8' \\\n  http://myhost/rest/api/content/123/child/attachment\n```\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.",
    successDescription: 'Returned if the attachments were added to the content.',
  })
  .input(
    v.object({
      id: v.string(),
      status: v.optional(v.optional(v.picklist(['current', 'draft']), 'current')),
    }),
  )
  .output(ContentArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiContentIdChildAttachmentAttachmentId = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/content/{id}/child/attachment/{attachmentId}',
    tags: ['Content - attachments'],
    summary: 'Update attachment properties',
    description:
      'Updates the attachment properties, i.e. the non-binary data of an attachment\nlike the filename, media-type, comment, and parent container.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
    successDescription: 'Returned if the attachment is updated.',
  })
  .input(
    v.object({
      id: v.string(),
      attachmentId: v.string(),
      type: v.pipe(v.string(), v.description('Set this to "attachment"')),
      status: v.optional(v.string()),
      title: v.optional(v.string()),
      container: v.optional(ContainerSchema),
      metadata: v.optional(v.partial(v.object({ mediaType: v.string() }))),
      extensions: v.optional(v.object({})),
      version: VersionSchema,
    }),
  )
  .output(ContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiContentIdChildAttachmentAttachmentIdData = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/content/{id}/child/attachment/{attachmentId}/data',
    tags: ['Content - attachments'],
    summary: 'Update attachment data',
    description:
      "Updates the binary data of an attachment, given the attachment ID, and\noptionally the comment and the minor edit field.\n\nThis method is essentially the same as [Create or update attachments](#api-content-id-child-attachment-put),\nexcept that it matches the attachment ID rather than the name.\n\nNote, you must set a `X-Atlassian-Token: nocheck` header on the request\nfor this method, otherwise it will be blocked. This protects against XSRF\nattacks, which is necessary as this method accepts multipart/form-data.\n\nThe media type 'multipart/form-data' is defined in [RFC 7578](https://www.ietf.org/rfc/rfc7578.txt).\nMost client libraries have classes that make it easier to implement\nmultipart posts, like the [MultipartEntityBuilder](https://hc.apache.org/httpcomponents-client-5.1.x/current/httpclient5/apidocs/)\nJava class provided by Apache HTTP Components.\n\nNote, according to [RFC 7578](https://tools.ietf.org/html/rfc7578#section-4.5),\nin the case where the form data is text,\nthe charset parameter for the \"text/plain\" Content-Type may be used to\nindicate the character encoding used in that part. In the case of this\nAPI endpoint, the `comment` body parameter should be sent with `type=text/plain`\nand `charset=utf-8` values. This will force the charset to be UTF-8.\n\nExample: This curl command updates an attachment (id='att456') that is attached\nto a piece of content (id='123') with a comment and `minorEdits`=true.\n\n``` bash\ncurl -D- \\\n  -u admin:admin \\\n  -X POST \\\n  -H 'X-Atlassian-Token: nocheck' \\\n  -F 'file=@\"example.txt\"' \\\n  -F 'minorEdit=\"true\"' \\\n  -F 'comment=\"Example attachment comment\"; type=text/plain; charset=utf-8' \\\n  http://myhost/rest/api/content/123/child/attachment/att456/data\n```\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.",
    successDescription: 'Returned if the attachment is updated.',
  })
  .input(v.object({ id: v.string(), attachmentId: v.string() }))
  .output(ContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdChildAttachmentAttachmentIdDownload = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/child/attachment/{attachmentId}/download',
    tags: ['Content - attachments'],
    summary: 'Get URI to download attachment',
    description: "Redirects the client to a URL that serves an attachment's binary data.",
  })
  .input(
    v.object({
      id: v.string(),
      attachmentId: v.string(),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdDescendant = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/descendant',
    tags: ['Content - children and descendants'],
    summary: 'Get content descendants',
    description:
      "Returns a map of the descendants of a piece of content. This is similar\nto [Get content children](#api-content-id-child-get), except that this\nmethod returns child pages at all levels, rather than just the direct\nchild pages.\n\nA piece of content has different types of descendants, depending on its type:\n\n- `page`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `whiteboard`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `database`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `embed`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `folder`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `blogpost`: descendant is `comment`, `attachment`\n- `attachment`: descendant is `comment`\n- `comment`: descendant is `attachment`\n\nThe map will always include all descendant types that are valid for the content.\nHowever, if the content has no instances of a descendant type, the map will\ncontain an empty array for that descendant type.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space, and permission to view the content if it\nis a page.",
    deprecated: true,
    successDescription: 'Returned if the requested descendants are returned.',
  })
  .input(
    v.object({
      id: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['attachment', 'comment', 'page'])),
        ),
      ),
    }),
  )
  .output(ContentChildrenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdDescendantType = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/descendant/{type}',
    tags: ['Content - children and descendants'],
    summary: 'Get content descendants by type',
    description:
      "Returns all descendants of a given type, for a piece of content. This is\nsimilar to [Get content children by type](#api-content-id-child-type-get),\nexcept that this method returns child pages at all levels, rather than just\nthe direct child pages.\n\nA piece of content has different types of descendants, depending on its type:\n\n- `page`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `whiteboard`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `database`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `embed`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `folder`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `blogpost`: descendant is `comment`, `attachment`\n- `attachment`: descendant is `comment`\n- `comment`: descendant is `attachment`\n\nCustom content types that are provided by apps can also be returned.\n\nIf the expand query parameter is used with the `body.export_view` and/or `body.styled_view` properties, then the query limit parameter will be restricted to a maximum value of 25.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space, and permission to view the content if it\nis a page.",
    deprecated: true,
    successDescription: 'Returned if the requested content is returned.',
  })
  .input(
    v.object({
      id: v.string(),
      type: v.picklist(['page', 'comment', 'attachment']),
      depth: v.optional(
        v.optional(
          v.picklist(['all', 'root', '<any positive integer argument in the range of 1 and 100>']),
          'all',
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(ContentArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroId = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/history/{version}/macro/id/{macroId}',
    tags: ['Content - macro body'],
    summary: 'Get macro body by macro ID',
    description:
      'Returns the body of a macro in storage format, for the given macro ID.\nThis includes information like the name of the macro, the body of the macro,\nand any macro parameters. This method is mainly used by Cloud apps.\n\nAbout the macro ID: When a macro is created in a new version of content,\nConfluence will generate a random ID for it, unless an ID is specified\n(by an app). The macro ID will look similar to this: \'50884bd9-0cb8-41d5-98be-f80943c14f96\'.\nThe ID is then persisted as new versions of content are created, and is\nonly modified by Confluence if there are conflicting IDs.\n\nFor Forge macros, the value for macro ID is the "local ID" of that particular ADF node.\nThis value can be retrieved either client-side by calling view.getContext() and accessing "localId"\non the resulting object, or server-side by examining the "local-id" parameter node inside the "parameters" node.\n\nNote that there are other attributes named "local-id", but only this particular one is used to store the macro ID.\n\nExample:\n<ac:adf-node type="extension">\n  <ac:adf-attribute key="extension-type">com.atlassian.ecosystem</ac:adf-attribute>\n  <ac:adf-attribute key="parameters">\n      <ac:adf-parameter key="local-id">e9c4aa10-73fa-417c-888d-48c719ae4165</ac:adf-parameter>\n  </ac:adf-parameter>\n</ac:adf-node>\n\nNote, to preserve backwards compatibility this resource will also match on\nthe hash of the macro body, even if a macro ID is found. This check will\neventually become redundant, as macro IDs are generated for pages and\ntransparently propagate out to all instances.\n\nThis backwards compatibility logic does not apply to Forge macros; those\ncan only be retrieved by their ID.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content that the macro is in.',
    successDescription: 'Returned if the requested macro body is returned.',
  })
  .input(
    v.object({
      id: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      macroId: v.string(),
    }),
  )
  .output(MacroInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertTo = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/history/{version}/macro/id/{macroId}/convert/{to}',
    tags: ['Content - macro body'],
    summary: 'Get macro body by macro ID and convert the representation synchronously',
    description:
      'Returns the body of a macro in format specified in path, for the given macro ID.\nThis includes information like the name of the macro, the body of the macro,\nand any macro parameters.\n\nAbout the macro ID: When a macro is created in a new version of content,\nConfluence will generate a random ID for it, unless an ID is specified\n(by an app). The macro ID will look similar to this: \'50884bd9-0cb8-41d5-98be-f80943c14f96\'.\nThe ID is then persisted as new versions of content are created, and is\nonly modified by Confluence if there are conflicting IDs.\n\nFor Forge macros, the value for macro ID is the "local ID" of that particular ADF node.\nThis value can be retrieved either client-side by calling view.getContext() and accessing "localId"\non the resulting object, or server-side by examining the "local-id" parameter node inside the "parameters" node.\n\nNote that there are other attributes named "local-id", but only this particular one is used to store the macro ID.\n\nExample:\n<ac:adf-node type="extension">\n  <ac:adf-attribute key="extension-type">com.atlassian.ecosystem</ac:adf-attribute>\n  <ac:adf-attribute key="parameters">\n      <ac:adf-parameter key="local-id">e9c4aa10-73fa-417c-888d-48c719ae4165</ac:adf-parameter>\n  </ac:adf-parameter>\n</ac:adf-node>\n\nNote, to preserve backwards compatibility this resource will also match on\nthe hash of the macro body, even if a macro ID is found. This check will\neventually become redundant, as macro IDs are generated for pages and\ntransparently propagate out to all instances.\n\nThis backwards compatibility logic does not apply to Forge macros; those\ncan only be retrieved by their ID.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content that the macro is in.',
    successDescription: 'Returned if the requested content body is returned.',
  })
  .input(
    v.object({
      id: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      macroId: v.string(),
      to: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      spaceKeyContext: v.optional(v.string()),
      embeddedContentRender: v.optional(
        v.optional(v.picklist(['current', 'version-at-save']), 'current'),
      ),
    }),
  )
  .output(ContentBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncTo = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/history/{version}/macro/id/{macroId}/convert/async/{to}',
    tags: ['Content - macro body'],
    summary: 'Get macro body by macro ID and convert representation Asynchronously',
    description:
      'Returns Async Id of the conversion task which will convert the macro into a content body of the desired format.\nThe result will be available for 5 minutes after completion of the conversion.\n\nAbout the macro ID: When a macro is created in a new version of content,\nConfluence will generate a random ID for it, unless an ID is specified\n(by an app). The macro ID will look similar to this: \'884bd9-0cb8-41d5-98be-f80943c14f96\'.\nThe ID is then persisted as new versions of content are created, and is\nonly modified by Confluence if there are conflicting IDs.\n\nFor Forge macros, the value for macro ID is the "local ID" of that particular ADF node.\nThis value can be retrieved either client-side by calling view.getContext() and accessing "localId"\non the resulting object, or server-side by examining the "local-id" parameter node inside the "parameters" node.\n\nNote that there are other attributes named "local-id", but only this particular one is used to store the macro ID.\n\nExample:\n<ac:adf-node type="extension">\n  <ac:adf-attribute key="extension-type">com.atlassian.ecosystem</ac:adf-attribute>\n  <ac:adf-attribute key="parameters">\n      <ac:adf-parameter key="local-id">e9c4aa10-73fa-417c-888d-48c719ae4165</ac:adf-parameter>\n  </ac:adf-parameter>\n</ac:adf-node>\n\nNote, to preserve backwards compatibility this resource will also match on\nthe hash of the macro body, even if a macro ID is found. This check will\neventually become redundant, as macro IDs are generated for pages and\ntransparently propagate out to all instances.\n\nThis backwards compatibility logic does not apply to Forge macros; those\ncan only be retrieved by their ID.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content that the macro is in.',
    successDescription: 'Returned if the requested macro conversion request is created.',
  })
  .input(
    v.object({
      id: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      macroId: v.string(),
      to: v.picklist(['export_view', 'view', 'styled_view']),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      allowCache: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      spaceKeyContext: v.optional(v.string()),
      embeddedContentRender: v.optional(
        v.optional(v.picklist(['current', 'version-at-save']), 'current'),
      ),
    }),
  )
  .output(AsyncIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiContentIdLabel = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/content/{id}/label',
    tags: ['Content labels'],
    summary: 'Add labels to content',
    description:
      'Adds labels to a piece of content. Does not modify the existing labels.\n\nNotes:\n\n- Labels can also be added when creating content ([Create content](#api-content-post)).\n- Labels can be updated when updating content ([Update content](#api-content-id-put)).\nThis will delete the existing labels and replace them with the labels in\nthe request.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
    successDescription: 'Returned if the labels are added to the content.',
  })
  .input(v.object({ id: v.string() }))
  .output(LabelArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiContentIdLabel = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/content/{id}/label',
    tags: ['Content labels'],
    summary: 'Remove label from content using query parameter',
    description:
      'Removes a label from a piece of content. Labels can\'t be deleted from archived content.\nThis is similar to [Remove label from content](#api-content-id-label-label-delete)\nexcept that the label name is specified via a query parameter.\n\nUse this method if the label name has "/" characters, as\n[Remove label from content using query parameter](#api-content-id-label-delete)\ndoes not accept "/" characters for the label name.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
    successStatus: 204,
    successDescription: 'Returned if the label is removed. The response body will be empty.',
  })
  .input(v.object({ id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiContentIdLabelLabel = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/content/{id}/label/{label}',
    tags: ['Content labels'],
    summary: 'Remove label from content',
    description:
      'Removes a label from a piece of content. Labels can\'t be deleted from archived content.\nThis is similar to [Remove label from content using query parameter](#api-content-id-label-delete)\nexcept that the label name is specified via a path parameter.\n\nUse this method if the label name does not have "/" characters, as the path\nparameter does not accept "/" characters for security reasons. Otherwise,\nuse [Remove label from content using query parameter](#api-content-id-label-delete).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
    successStatus: 204,
    successDescription: 'Returned if the label is removed. The response body will be empty.',
  })
  .input(v.object({ id: v.string(), label: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdNotificationChildCreated = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/notification/child-created',
    tags: ['Content watches'],
    summary: 'Get watches for page',
    description:
      "Returns the watches for a page. A user that watches a page will receive\nreceive notifications when the page is updated.\n\nIf you want to manage watches for a page, use the following `user` methods:\n\n- [Get content watch status for user](#api-user-watch-content-contentId-get)\n- [Add content watch](#api-user-watch-content-contentId-post)\n- [Remove content watch](#api-user-watch-content-contentId-delete)\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested watches are returned.',
  })
  .input(
    v.object({
      id: v.string(),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
    }),
  )
  .output(WatchArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdNotificationCreated = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/notification/created',
    tags: ['Content watches'],
    summary: 'Get watches for space',
    description:
      "Returns all space watches for the space that the content is in. A user that\nwatches a space will receive receive notifications when any content in the\nspace is updated.\n\nIf you want to manage watches for a space, use the following `user` methods:\n\n- [Get space watch status for user](#api-user-watch-space-spaceKey-get)\n- [Add space watch](#api-user-watch-space-spaceKey-post)\n- [Remove space watch](#api-user-watch-space-spaceKey-delete)\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested watches are returned.',
  })
  .input(
    v.object({
      id: v.string(),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
    }),
  )
  .output(SpaceWatchArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiContentIdPagehierarchyCopy = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/content/{id}/pagehierarchy/copy',
    tags: ['Content - children and descendants'],
    summary: 'Copy page hierarchy',
    description:
      'Copy page hierarchy allows the copying of an entire hierarchy of pages and their associated properties, permissions and attachments.\n The id path parameter refers to the content id of the page to copy, and the new parent of this copied page is defined using the destinationPageId in the request body.\n The titleOptions object defines the rules of renaming page titles during the copy;\n for example, search and replace can be used in conjunction to rewrite the copied page titles.\n\n Response example:\n <pre><code>\n {\n      "id" : "1180606",\n      "links" : {\n           "status" : "/rest/api/longtask/1180606"\n      }\n }\n </code></pre>\n Use the /longtask/<taskId> REST API to get the copy task status.',
    successStatus: 202,
    successDescription: 'Returns a full JSON representation of a long running task',
  })
  .input(
    v.object({
      id: v.string(),
      copyAttachments: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, attachments are copied to the destination page.'),
        ),
      ),
      copyPermissions: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, page permissions are copied to the destination page.'),
        ),
      ),
      copyProperties: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, content properties are copied to the destination page.'),
        ),
      ),
      copyLabels: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, labels are copied to the destination page.'),
        ),
      ),
      copyCustomContents: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, custom contents are copied to the destination page.'),
        ),
      ),
      copyDescendants: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description('If set to `true`, descendants are copied to the destination page.'),
        ),
      ),
      destinationPageId: ContentIdSchema,
      titleOptions: v.optional(CopyPageHierarchyTitleOptionsSchema),
    }),
  )
  .output(LongTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiContentIdCopy = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/content/{id}/copy',
    tags: ['Content - children and descendants'],
    summary: 'Copy single page',
    description:
      "Copies a single page and its associated properties, permissions, attachments, and custom contents.\n The `id` path parameter refers to the content ID of the page to copy. The target of the page to be copied\n is defined using the `destination` in the request body and can be one of the following types.\n\n  - `space`: page will be copied to the specified space as a root page on the space\n  - `parent_page`: page will be copied as a child of the specified parent page\n  - `parent_content`: page will be copied as a child of the specified parent content\n  - `existing_page`: page will be copied and replace the specified page\n\nBy default, the following objects are expanded: `space`, `history`, `version`.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Add' permission for the space that the content will be copied in and permission to update the content if copying to an `existing_page`.",
    successDescription: 'Returned if the content is copied.',
  })
  .input(
    v.object({
      id: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      copyAttachments: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, attachments are copied to the destination page.'),
        ),
      ),
      copyPermissions: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, page permissions are copied to the destination page.'),
        ),
      ),
      copyProperties: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, content properties are copied to the destination page.'),
        ),
      ),
      copyLabels: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, labels are copied to the destination page.'),
        ),
      ),
      copyCustomContents: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to `true`, custom contents are copied to the destination page.'),
        ),
      ),
      destination: CopyPageRequestDestinationSchema,
      pageTitle: v.optional(
        v.pipe(
          v.string(),
          v.description('If defined, this will replace the title of the destination page.'),
        ),
      ),
      body: v.optional(
        v.pipe(
          v.partial(
            v.object({ storage: ContentBodyCreateSchema, editor2: ContentBodyCreateSchema }),
          ),
          v.description('If defined, this will replace the body of the destination page.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiContentIdPermissionCheck = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/content/{id}/permission/check',
    tags: ['Content permissions'],
    summary: 'Check content permissions',
    description:
      "Check if a user or a group can perform an operation to the specified content. The `operation` to check\nmust be provided. The user’s account ID or the ID of the group can be provided in the `subject` to check\npermissions against a specified user or group. The following permission checks are done to make sure that the\nuser or group has the proper access:\n\n- site permissions\n- space permissions\n- content restrictions\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission) if checking permission for self,\notherwise 'Confluence Administrator' global permission is required.",
    successDescription: 'Returned if the permission check completed successfully',
  })
  .input(
    v.object({
      id: v.string(),
      subject: PermissionSubjectWithGroupIdSchema,
      operation: v.pipe(
        v.picklist(['read', 'update', 'delete']),
        v.description('The content permission operation to check.'),
      ),
    }),
  )
  .output(PermissionCheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdRestriction = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/restriction',
    tags: ['Content restrictions'],
    summary: 'Get restrictions',
    description:
      'Returns the restrictions on a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
    successDescription: 'Returned if the requested restrictions are returned.',
  })
  .input(
    v.object({
      id: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'restrictions.user',
              'read.restrictions.user',
              'update.restrictions.user',
              'restrictions.group',
              'read.restrictions.group',
              'update.restrictions.group',
              'content',
            ]),
          ),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(ContentRestrictionArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiContentIdRestriction = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/content/{id}/restriction',
    tags: ['Content restrictions'],
    summary: 'Add restrictions',
    description:
      "Adds the supplied users and groups to the content's restrictions, preserving\nexisting restrictions. Use `read` for viewing restrictions and `update` for\nediting restrictions. Omitted or empty user and group lists add no restrictions.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.",
    successDescription: 'Returned if the requested restrictions are added.',
  })
  .input(
    v.object({
      id: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'restrictions.user',
              'read.restrictions.user',
              'update.restrictions.user',
              'restrictions.group',
              'read.restrictions.group',
              'update.restrictions.group',
              'content',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(ContentRestrictionArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiContentIdRestriction = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/content/{id}/restriction',
    tags: ['Content restrictions'],
    summary: 'Update restrictions',
    description:
      'Updates restrictions for a piece of content. For each operation in the request,\nthe supplied `user` and `group` lists replace the corresponding existing lists.\nOmitted operations and omitted user or group lists are preserved. An explicitly\nempty list (`{"results": []}` or `[]`) clears that list.\n\nUse `read` for viewing restrictions and `update` for editing restrictions.\nWhile content remains view restricted, an editor must also be able to view it.\nRemoving an editor\'s `read` restriction while retaining their `update` restriction\nreturns `400`. Remove their `update` restriction too, or clear all `read`\nrestrictions to remove direct viewing restrictions. Restrictions inherited\nfrom ancestors still apply.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
    successDescription: 'Returned if the requested restrictions are updated.',
  })
  .input(
    v.object({
      id: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'restrictions.user',
              'read.restrictions.user',
              'update.restrictions.user',
              'restrictions.group',
              'read.restrictions.group',
              'update.restrictions.group',
              'content',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(ContentRestrictionArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiContentIdRestriction = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/content/{id}/restriction',
    tags: ['Content restrictions'],
    summary: 'Delete restrictions',
    description:
      'Removes all restrictions (read and update) on a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
    successDescription: 'Returned if the restrictions are removed.',
  })
  .input(
    v.object({
      id: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'restrictions.user',
              'read.restrictions.user',
              'update.restrictions.user',
              'restrictions.group',
              'read.restrictions.group',
              'update.restrictions.group',
              'content',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(ContentRestrictionArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdRestrictionByOperation = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/restriction/byOperation',
    tags: ['Content restrictions'],
    summary: 'Get restrictions by operation',
    description:
      'Returns restrictions on a piece of content by operation. This method is\nsimilar to [Get restrictions](#api-content-id-restriction-get) except that\nthe operations are properties of the return object, rather than items in\na results array.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
    successDescription: 'Returned if the requested restrictions are returned.',
  })
  .input(
    v.object({
      id: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['restrictions.user', 'restrictions.group', 'content'])),
        ),
      ),
    }),
  )
  .output(
    v.record(
      v.string(),
      v.partial(v.object({ operationType: ContentRestrictionSchema, _links: GenericLinksSchema })),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdRestrictionByOperationOperationKey = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}',
    tags: ['Content restrictions'],
    summary: 'Get restrictions for operation',
    description:
      'Returns the restictions on a piece of content for a given operation (read\nor update).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
    successDescription: 'Returned if the requested restrictions are returned.',
  })
  .input(
    v.object({
      id: v.string(),
      operationKey: v.picklist(['read', 'update']),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['restrictions.user', 'restrictions.group', 'content'])),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(ContentRestrictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/byGroupId/{groupId}',
    tags: ['Content restrictions'],
    summary: 'Get content restriction status for group',
    description:
      'Returns whether the specified content restriction applies to a group.\nFor example, if a page with `id=123` has a `read` restriction for the `123456` group id,\nthe following request will return `true`:\n\n`/wiki/rest/api/content/123/restriction/byOperation/read/byGroupId/123456`\n\nNote that a response of `true` does not guarantee that the group can view the page, as it does not account for\naccount-inherited restrictions, space permissions, or even product access. For more\ninformation, see [Confluence permissions](https://confluence.atlassian.com/x/_AozKw).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
    successDescription:
      'Returns true if the content restriction applies to the group. The response\nwill not return a response body.',
  })
  .input(
    v.object({ id: v.string(), operationKey: v.picklist(['read', 'update']), groupId: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/byGroupId/{groupId}',
    tags: ['Content restrictions'],
    summary: 'Add group to content restriction',
    description:
      'Adds a group to a content restriction by Group Id. That is, grant read or update\npermission to the group for a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
    successDescription:
      'Returned if the group is added to the content restriction by Group Id. The response\nbody will be empty.',
  })
  .input(
    v.object({ id: v.string(), operationKey: v.picklist(['read', 'update']), groupId: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/byGroupId/{groupId}',
    tags: ['Content restrictions'],
    summary: 'Remove group from content restriction',
    description:
      'Removes a group from a content restriction. That is, remove read or update\npermission for the group for a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
    successDescription:
      'Returned if the group is removed from the content restriction. The response\nbody will be empty.',
  })
  .input(
    v.object({ id: v.string(), operationKey: v.picklist(['read', 'update']), groupId: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdRestrictionByOperationOperationKeyUser = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/user',
    tags: ['Content restrictions'],
    summary: 'Get content restriction status for user',
    description:
      'Returns whether the specified content restriction applies to a user.\nFor example, if a page with `id=123` has a `read` restriction for a user with an account ID of\n`384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`, the following request will return `true`:\n\n`/wiki/rest/api/content/123/restriction/byOperation/read/user?accountId=384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`\n\nNote that a response of `true` does not guarantee that the user can view the page, as it does not account for\naccount-inherited restrictions, space permissions, or even product access. For more\ninformation, see [Confluence permissions](https://confluence.atlassian.com/x/_AozKw).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
    successDescription:
      'Return true if the content restriction applies to the user. The response\nbody will be empty.',
  })
  .input(
    v.object({
      id: v.string(),
      operationKey: v.string(),
      key: v.optional(v.string()),
      username: v.optional(v.string()),
      accountId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiContentIdRestrictionByOperationOperationKeyUser = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/user',
    tags: ['Content restrictions'],
    summary: 'Add user to content restriction',
    description:
      'Adds a user to a content restriction. That is, grant read or update\npermission to the user for a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
    successDescription:
      'Returned if the user is added to the content restriction. The response\nbody will be empty.',
  })
  .input(
    v.object({
      id: v.string(),
      operationKey: v.string(),
      key: v.optional(v.string()),
      username: v.optional(v.string()),
      accountId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUser = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/user',
    tags: ['Content restrictions'],
    summary: 'Remove user from content restriction',
    description:
      'Removes a user from a content restriction. That is, remove read or update\npermission for the user for a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
    successDescription:
      'Returned if the user is removed from the content restriction. The response\nbody will be empty.',
  })
  .input(
    v.object({
      id: v.string(),
      operationKey: v.picklist(['read', 'update']),
      key: v.optional(v.string()),
      username: v.optional(v.string()),
      accountId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdState = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/state',
    tags: ['Content states'],
    summary: 'Get content state',
    description:
      'Gets the current content state of the draft or current version of content. To specify the draft version, set\nthe parameter status to draft, otherwise archived or current will get the relevant published state.\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
    successDescription: 'Returned if permission allows viewing of content.',
  })
  .input(
    v.object({
      id: v.string(),
      status: v.optional(v.optional(v.picklist(['current', 'draft', 'archived']), 'current')),
    }),
  )
  .output(ContentStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiContentIdState = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/content/{id}/state',
    tags: ['Content states'],
    summary: 'Set the content state of a content and publishes a new version of the content.',
    description:
      "Sets the content state of the content specified and creates a new version\n(publishes the content without changing the body) of the content with the new state.\n\nYou may pass in either an id of a state, or the name and color of a desired new state.\nIf all 3 are passed in, id will be used.\nIf the name and color passed in already exist under the current user's existing custom states, the existing state will be reused.\nIf custom states are disabled in the space of the content (which can be determined by getting the content state space settings of the content's space)\nthen this set will fail.\n\nYou may not remove a content state via this PUT request. You must use the DELETE method. A specified state is required in the body of this request.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.",
    successDescription: 'Returned if content state is set successfully.',
  })
  .input(
    v.object({
      id: v.string(),
      status: v.picklist(['current', 'draft']),
      name: v.optional(
        v.pipe(v.string(), v.description('Name of content state. Maximum 20 characters.')),
      ),
      color: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Color of state. Must be in 6 digit hex form (#FFFFFF). The default colors offered in the UI are:\n #ff7452 (red),\n #2684ff (blue),\n #ffc400 (yellow),\n #57d9a3 (green), and\n #8777d9 (purple)',
          ),
        ),
      ),
    }),
  )
  .output(ContentStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiContentIdState = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/content/{id}/state',
    tags: ['Content states'],
    summary: 'Removes the content state of a content and publishes a new version.',
    description:
      'Removes the content state of the content specified and creates a new version\n(publishes the content without changing the body) of the content with the new status.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
    successDescription: 'Returned if content state is removed from content.',
  })
  .input(v.object({ id: v.string(), status: v.optional(v.picklist(['current', 'draft'])) }))
  .output(ContentStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentIdStateAvailable = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content/{id}/state/available',
    tags: ['Content states'],
    summary: 'Gets available content states for content.',
    description:
      'Gets content states that are available for the content to be set as.\nWill return all enabled Space Content States.\nWill only return most the 3 most recently published custom content states to match UI editor list.\nTo get all custom content states, use the /content-states endpoint.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
    successDescription: 'Returned if the content is found and permission is valid.',
  })
  .input(v.object({ id: v.string() }))
  .output(AvailableContentStatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiContentIdVersion = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/content/{id}/version',
    tags: ['Content versions'],
    summary: 'Restore content version',
    description:
      'Restores a historical version to be the latest version. That is, a new version\nis created with the content of the historical version.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
    successDescription: 'Returned if the version is restored.',
  })
  .input(
    v.object({
      id: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      operationKey: v.pipe(v.literal('restore'), v.description("Set to 'restore'.")),
      params: v.object({
        versionNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The version number to be restored.'),
        ),
        message: v.pipe(v.string(), v.description('Description for the version.')),
        restoreTitle: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, the content title will be the same as the title from the version restored. Defaults to `false`.',
          ),
        ),
      }),
    }),
  )
  .output(VersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiContentIdVersionVersionNumber = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/content/{id}/version/{versionNumber}',
    tags: ['Content versions'],
    summary: 'Delete content version',
    description:
      'Delete a historical version. This does not delete the changes made to the\ncontent in that version, rather the changes for the deleted version are\nrolled up into the next version. Note, you cannot delete the current version.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
    successStatus: 204,
    successDescription: 'Returned if the version is deleted.',
  })
  .input(
    v.object({
      id: v.string(),
      versionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentStates = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/content-states',
    tags: ['Content states'],
    summary: 'Get Custom Content States',
    description:
      'Get custom content states that authenticated user has created.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**\nMust have user authentication.',
    successDescription:
      'Custom Content States that user has crated. Returned if user authenticated.',
  })
  .output(v.array(ContentStateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiContentbodyConvertAsyncTo = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/contentbody/convert/async/{to}',
    tags: ['Content body'],
    summary: 'Asynchronously convert content body',
    description:
      "Converts a content body from one format to another format asynchronously.\nReturns the asyncId for the asynchronous task.\n\nSupported conversions:\n\n- atlas_doc_format: editor, export_view, storage, styled_view, view\n- storage: atlas_doc_format, editor, export_view, styled_view, view\n- editor: storage\n\nNo other conversions are supported at the moment.\nOnce a conversion is completed, it will be available for 5 minutes at the result endpoint.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nIf request specifies 'contentIdContext', 'View' permission for the space, and permission to view the content.",
    successDescription:
      'Returned if the content is added to the messaging queue for conversion. This id will be available for 5 minutes after the conversion is complete.',
  })
  .input(
    v.object({
      to: v.literal('export_view'),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      spaceKeyContext: v.optional(v.string()),
      contentIdContext: v.optional(v.string()),
      allowCache: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      embeddedContentRender: v.optional(
        v.optional(v.picklist(['current', 'version-at-save']), 'current'),
      ),
      value: v.pipe(v.string(), v.description('The body of the content in the relevant format.')),
      representation: v.pipe(
        v.picklist([
          'view',
          'export_view',
          'styled_view',
          'storage',
          'editor',
          'editor2',
          'anonymous_export_view',
          'wiki',
          'atlas_doc_format',
          'plain',
          'raw',
        ]),
        v.description(
          "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
        ),
      ),
    }),
  )
  .output(AsyncIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentbodyConvertAsyncId = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/contentbody/convert/async/{id}',
    tags: ['Content body'],
    summary:
      'Get asynchronously converted content body from the id or the current status of the task.',
    description:
      "Returns the content body for the corresponding `asyncId` of a completed conversion task. If\nthe task is not completed, the task status is returned instead.\n\nOnce a conversion task is completed, the result can be obtained for up to 5 minutes, or\nuntil an identical conversion request is made again with the `allowCache` parameter set to\nfalse.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nIf request specifies 'contentIdContext', 'View' permission for the space, and permission to view the content.",
    successDescription:
      'Returned if successfully found an async conversion task associated with the id.',
  })
  .input(v.object({ id: v.string() }))
  .output(AsyncContentBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiContentbodyConvertAsyncBulkTasks = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/contentbody/convert/async/bulk/tasks',
    tags: ['Content body'],
    summary: 'Get asynchronous content body conversion task result in bulk',
    description:
      "Returns the content body for the corresponding `asyncId` of a completed conversion task. If\nthe task is not completed, the task status is returned instead.\n\nOnce a conversion task is completed, the result can be obtained for up to 5 minutes, or\nuntil an identical conversion request is made again with the `allowCache` parameter set to\nfalse.\n\nNote that there is a maximum limit of 50 task results per request to this endpoint.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if asynchronous conversion tasks are successfully found.',
  })
  .input(
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(AsyncContentBodyArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiContentbodyConvertAsyncBulkTasks = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/contentbody/convert/async/bulk/tasks',
    tags: ['Content body'],
    summary: 'Create asynchronous content body conversion tasks in bulk',
    description:
      "Asynchronously converts content bodies from one format to another format in bulk. Use the Content body\nREST API to get the status of conversion tasks. Note that there is a maximum limit of 10 conversions per\nrequest to this endpoint.\n\nSupported conversions:\n\n- storage: editor, export_view, styled_view, view\n- editor: storage\n\nOnce a conversion task is completed, it is available for polling for up to 5 minutes.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space, and permission to view the content if the `spaceKeyContext` or\n`contentIdContext` are present.",
    successDescription:
      'Returned if asynchronous tasks are created to convert content bodies. If a conversion task fails to be created, a “FAILED_TO_QUEUE” string will be returned instead of an asyncId.',
  })
  .input(BulkContentBodyConversionInputSchema)
  .output(AsyncIdArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiLabel = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/label',
    tags: ['Label info'],
    summary: 'Get label information',
    description:
      "Returns label information and a list of contents associated with the label.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission). Only contents\nthat the user is permitted to view is returned.",
    successDescription: 'Returned if the query fetches zero or more results.',
  })
  .input(
    v.object({
      name: v.string(),
      type: v.optional(v.picklist(['page', 'blogpost', 'attachment', 'page_template'])),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
    }),
  )
  .output(LabelDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiGroup = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/group',
    tags: ['Group'],
    summary: 'Get groups',
    description:
      "Returns all user groups. The returned groups are ordered alphabetically in\nascending order by group name.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested groups are returned.',
  })
  .input(
    v.object({
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
      accessType: v.optional(v.picklist(['user', 'admin', 'site-admin'])),
    }),
  )
  .output(GroupArrayWithLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiGroup = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/group',
    tags: ['Group'],
    summary: 'Create new user group',
    description:
      'Creates a new user group.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nUser must be a site admin.',
    successStatus: 201,
    successDescription: 'Returned if the group was created successfully.',
  })
  .input(GroupNameSchema)
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiGroupById = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/group/by-id',
    tags: ['Group'],
    summary: 'Get group',
    description:
      "Returns a user group for a given group id.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested group is returned.',
  })
  .input(v.object({ id: v.string() }))
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiGroupById = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/group/by-id',
    tags: ['Group'],
    summary: 'Delete user group',
    description:
      'Delete user group.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nUser must be a site admin.',
    successStatus: 204,
    successDescription: 'Returned if the group was removed successfully.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiGroupPicker = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/group/picker',
    tags: ['Group'],
    summary: 'Search groups by partial query',
    description: 'Get search results of groups by partial query provided.',
    successDescription: 'Returns a full JSON representation of group collection.',
  })
  .input(
    v.object({
      query: v.string(),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
      shouldReturnTotalSize: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(GroupArrayWithLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiGroupGroupIdMembersByGroupId = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/group/{groupId}/membersByGroupId',
    tags: ['Group'],
    summary: 'Get group members',
    description:
      "Returns the users that are members of a group.\n\nUse updated Get group API\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested users are returned.',
  })
  .input(
    v.object({
      groupId: v.string(),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
      shouldReturnTotalSize: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
        ),
      ),
    }),
  )
  .output(UserArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiGroupUserByGroupId = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/group/userByGroupId',
    tags: ['Group'],
    summary: 'Add member to group by groupId',
    description:
      'Adds a user as a member in a group represented by its groupId\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nUser must be a site admin.',
    successStatus: 201,
    successDescription: 'Returned if the group was created successfully.',
  })
  .input(v.object({ groupId: v.string(), accountId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiGroupUserByGroupId = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/group/userByGroupId',
    tags: ['Group'],
    summary: 'Remove member from group using group id',
    description:
      'Remove user as a member from a group.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nUser must be a site admin.',
    successStatus: 204,
    successDescription: 'Returned if the group was removed successfully.',
  })
  .input(
    v.object({
      groupId: v.string(),
      accountId: v.string(),
      key: v.optional(v.string()),
      username: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiLongtask = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/longtask',
    tags: ['Long-running task'],
    summary: 'Get long-running tasks',
    description:
      "Returns information about all active long-running tasks (e.g. space export),\nsuch as how long each task has been running and the percentage of each task\nthat has completed.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested tasks are returned.',
  })
  .input(
    v.object({
      key: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(LongTaskStatusArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiLongtaskId = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/longtask/{id}',
    tags: ['Long-running task'],
    summary: 'Get long-running task',
    description:
      "Returns information about an active long-running task (e.g. space export),\nsuch as how long it has been running and the percentage of the task that\nhas completed.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested task is returned.',
  })
  .input(v.object({ id: v.string() }))
  .output(LongTaskStatusWithLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetType = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/relation/{relationName}/from/{sourceType}/{sourceKey}/to/{targetType}',
    tags: ['Relation'],
    summary: 'Find target entities related to a source entity',
    description:
      "Returns all target entities that have a particular relationship to the\nsource entity. Note, relationships are one way.\n\nFor example, the following method finds all content that the current user\nhas an 'ignore' relationship with:\n`GET /wiki/rest/api/relation/ignore/from/user/current/to/content`\nNote, 'ignore' is an example custom relationship type.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view both the target entity and source entity.",
    successDescription: 'Returned if the requested relationships are returned.',
  })
  .input(
    v.object({
      relationName: v.string(),
      sourceType: v.picklist(['user', 'content', 'space']),
      sourceKey: v.string(),
      targetType: v.picklist(['user', 'content', 'space']),
      sourceStatus: v.optional(v.string()),
      targetStatus: v.optional(v.string()),
      sourceVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      targetVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['relationData', 'source', 'target'])),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(RelationArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/relation/{relationName}/from/{sourceType}/{sourceKey}/to/{targetType}/{targetKey}',
    tags: ['Relation'],
    summary: 'Find relationship from source to target',
    description:
      "Find whether a particular type of relationship exists from a source\nentity to a target entity. Note, relationships are one way.\n\nFor example, you can use this method to find whether the current user has\nselected a particular page as a favorite (i.e. 'save for later'):\n`GET /wiki/rest/api/relation/favourite/from/user/current/to/content/123`\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view both the target entity and source entity.",
    successDescription: 'Returned if the relationship exists.',
  })
  .input(
    v.object({
      relationName: v.string(),
      sourceType: v.picklist(['user', 'content', 'space']),
      sourceKey: v.string(),
      targetType: v.picklist(['user', 'content', 'space']),
      targetKey: v.string(),
      sourceStatus: v.optional(v.string()),
      targetStatus: v.optional(v.string()),
      sourceVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      targetVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['relationData', 'source', 'target'])),
        ),
      ),
    }),
  )
  .output(RelationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/relation/{relationName}/from/{sourceType}/{sourceKey}/to/{targetType}/{targetKey}',
    tags: ['Relation'],
    summary: 'Create relationship',
    description:
      "Creates a relationship between two entities (user, space, content). The\n'favourite' relationship is supported by default, but you can use this method\nto create any type of relationship between two entities.\n\nFor example, the following method creates a 'sibling' relationship between\ntwo pieces of content:\n`PUT /wiki/rest/api/relation/sibling/from/content/123/to/content/456`\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the relationship is created.',
  })
  .input(
    v.object({
      relationName: v.string(),
      sourceType: v.picklist(['user', 'content', 'space']),
      sourceKey: v.string(),
      targetType: v.picklist(['user', 'content', 'space']),
      targetKey: v.string(),
      sourceStatus: v.optional(v.string()),
      targetStatus: v.optional(v.string()),
      sourceVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      targetVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(RelationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/relation/{relationName}/from/{sourceType}/{sourceKey}/to/{targetType}/{targetKey}',
    tags: ['Relation'],
    summary: 'Delete relationship',
    description:
      "Deletes a relationship between two entities (user, space, content).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).\nFor favourite relationships, the current user can only delete their own\nfavourite relationships. A space administrator can delete favourite\nrelationships for any user.",
    successStatus: 204,
    successDescription:
      "Returned if the relationship is deleted or the relationship didn't\nexist.",
  })
  .input(
    v.object({
      relationName: v.string(),
      sourceType: v.picklist(['user', 'content', 'space']),
      sourceKey: v.string(),
      targetType: v.picklist(['user', 'content', 'space']),
      targetKey: v.string(),
      sourceStatus: v.optional(v.string()),
      targetStatus: v.optional(v.string()),
      sourceVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      targetVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceType = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/relation/{relationName}/to/{targetType}/{targetKey}/from/{sourceType}',
    tags: ['Relation'],
    summary: 'Find source entities related to a target entity',
    description:
      "Returns all target entities that have a particular relationship to the\nsource entity. Note, relationships are one way.\n\nFor example, the following method finds all users that have a 'collaborator'\nrelationship to a piece of content with an ID of '1234':\n`GET /wiki/rest/api/relation/collaborator/to/content/1234/from/user`\nNote, 'collaborator' is an example custom relationship type.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view both the target entity and source entity.",
    successDescription: 'Returned if the requested relationships are returned.',
  })
  .input(
    v.object({
      relationName: v.string(),
      sourceType: v.picklist(['user', 'content', 'space']),
      targetType: v.picklist(['user', 'content', 'space']),
      targetKey: v.string(),
      sourceStatus: v.optional(v.string()),
      targetStatus: v.optional(v.string()),
      sourceVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      targetVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['relationData', 'source', 'target'])),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(RelationArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSearch = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/search',
    tags: ['Search'],
    summary: 'Search content',
    description:
      'Searches for content using the\n[Confluence Query Language (CQL)](https://developer.atlassian.com/cloud/confluence/advanced-searching-using-cql/).\n\n**Note that CQL input queries submitted through the `/wiki/rest/api/search` endpoint no longer support user-specific fields like `user`, `user.fullname`, `user.accountid`, and `user.userkey`.** \nSee this [deprecation notice](https://developer.atlassian.com/cloud/confluence/deprecation-notice-search-api/) for more details.\n\nExample initial call:\n```\n/wiki/rest/api/search?cql=type=page&limit=25\n```\n\nExample response:\n```\n{\n  "results": [\n    { ... },\n    { ... },\n    ...\n    { ... }\n  ],\n  "limit": 25,\n  "size": 25,\n  ...\n  "_links": {\n    "base": "<url>",\n    "context": "<url>",\n    "next": "/rest/api/search?cql=type=page&limit=25&cursor=raNDoMsTRiNg",\n    "self": "<url>"\n  }\n}\n```\n\nWhen additional results are available, returns `next` and `prev` URLs to retrieve them in subsequent calls. The URLs each contain a cursor that points to the appropriate set of results. Use `limit` to specify the number of results returned in each call.\n\nExample subsequent call (taken from example response):\n```\n/wiki/rest/api/search?cql=type=page&limit=25&cursor=raNDoMsTRiNg\n```\nThe response to this will have a `prev` URL similar to the `next` in the example response.\n\nIf the expand query parameter is used with the `body.export_view` and/or `body.styled_view` properties, then the query limit parameter will be restricted to a maximum value of 25.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the entities. Note, only entities that the user has\npermission to view will be returned.',
    successDescription: 'Returned if the requested results are returned.',
  })
  .input(
    v.object({
      cql: v.string(),
      cqlcontext: v.optional(v.string()),
      cursor: v.optional(v.string()),
      next: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      prev: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      includeArchivedSpaces: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      excludeCurrentSpaces: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      excerpt: v.optional(
        v.optional(
          v.picklist(['highlight', 'indexed', 'none', 'highlight_unescaped', 'indexed_unescaped']),
          'highlight',
        ),
      ),
      sitePermissionTypeFilter: v.optional(
        v.optional(v.picklist(['all', 'externalCollaborator', 'none']), 'none'),
      ),
      _: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(SearchPageResponseSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSearchUser = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/search/user',
    tags: ['Search'],
    summary: 'Search users',
    description:
      "Searches for users using user-specific queries from the\n[Confluence Query Language (CQL)](https://developer.atlassian.com/cloud/confluence/advanced-searching-using-cql/).\n\nNote that CQL input queries submitted through the `/wiki/rest/api/search/user` endpoint only support user-specific fields like `user`, `user.fullname`, `user.accountid`, and `user.userkey`.\n\nNote that some user fields may be set to null depending on the user's privacy settings.\nThese are: email, profilePicture, displayName, and timeZone.",
    successDescription: 'Returned if the requested results are returned.',
  })
  .input(
    v.object({
      cql: v.string(),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      sitePermissionTypeFilter: v.optional(
        v.optional(v.picklist(['all', 'externalCollaborator', 'none']), 'none'),
      ),
    }),
  )
  .output(SearchPageResponseSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSettingsLookandfeel = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/settings/lookandfeel',
    tags: ['Settings'],
    summary: 'Get look and feel settings',
    description:
      'Returns the look and feel settings for the site or a single space. This\nincludes attributes such as the color scheme, padding, and border radius.\n\nThe look and feel settings for a space can be inherited from the global\nlook and feel settings or provided by a theme.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nNone',
    successDescription: 'Returned if the requested look and feel settings are returned.',
  })
  .input(v.object({ spaceKey: v.optional(v.string()) }))
  .output(LookAndFeelSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiSettingsLookandfeel = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/settings/lookandfeel',
    tags: ['Settings'],
    summary: 'Select look and feel settings',
    description:
      "Sets the look and feel settings to the default (global) settings, the\ncustom settings, or the current theme's settings for a space.\nThe custom and theme settings can only be selected if there is already\na theme set for a space. Note, the default space settings are inherited\nfrom the current global settings.\n\n**[Permissions](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) required**:\n[`manage/look-and-feel`](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) permission for the space.\n\n**Note:** To find the display name for each permission ID, call the [Get available space permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) API.",
    successDescription: 'Returned if the look and feel settings were set.',
  })
  .input(LookAndFeelSelectionSchema)
  .output(LookAndFeelSelectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiSettingsLookandfeelCustom = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/settings/lookandfeel/custom',
    tags: ['Settings'],
    summary: 'Update look and feel settings',
    description:
      "Updates the look and feel settings for the site or for a single space.\nIf custom settings exist, they are updated. If no custom settings exist,\nthen a set of custom settings is created.\n\nNote, if a theme is selected for a space, the space look and feel settings\nare provided by the theme and cannot be overridden.\n\n**[Permissions](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) required**:\n\n- If `spaceKey` is specified, [`manage/look-and-feel`](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) permission for the space.\n- If `spaceKey` is omitted, 'Confluence Administrator' global permission.\n\n**Note:** To find the display name for each permission ID, call the [Get available space permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) API.",
    successDescription: 'Returned if the look and feel settings are updated.',
  })
  .input(
    v.object({
      spaceKey: v.optional(v.string()),
      headings: v.object({ color: v.string() }),
      links: v.object({ color: v.string() }),
      menus: MenusLookAndFeelSchema,
      header: HeaderLookAndFeelSchema,
      horizontalHeader: v.optional(HorizontalHeaderLookAndFeelSchema),
      content: ContentLookAndFeelSchema,
      bordersAndDividers: v.object({ color: v.string() }),
      spaceReference: v.optional(v.nullable(v.object({}))),
    }),
  )
  .output(LookAndFeelWithLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiSettingsLookandfeelCustom = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/settings/lookandfeel/custom',
    tags: ['Settings'],
    summary: 'Reset look and feel settings',
    description:
      "Resets the custom look and feel settings for the site or a single space.\nThis changes the values of the custom settings to be the same as the\ndefault settings. It does not change which settings (default or custom)\nare selected. Note, the default space settings are inherited from the\ncurrent global settings.\n\n**[Permissions](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) required**:\n\n- If `spaceKey` is specified, [`manage/look-and-feel`](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) permission for the space.\n- If `spaceKey` is omitted, 'Confluence Administrator' global permission.\n\n**Note:** To find the display name for each permission ID, call the [Get available space permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) API.",
    successStatus: 204,
    successDescription: 'Returned if the look and feel settings have been reset.',
  })
  .input(v.object({ spaceKey: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSettingsSystemInfo = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/settings/systemInfo',
    tags: ['Settings'],
    summary: 'Get system info',
    description:
      "Returns the system information for the Confluence Cloud tenant. This\ninformation is used by Atlassian.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription:
      'Returned if the system information for the Confluence Cloud tenant\nis returned.',
  })
  .output(SystemInfoEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSettingsTheme = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/settings/theme',
    tags: ['Themes'],
    summary: 'Get themes',
    description:
      'Returns all themes, not including the default theme.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: None',
    successDescription: 'Returned if the requested themes are returned.',
  })
  .input(
    v.object({
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(ThemeArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSettingsThemeSelected = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/settings/theme/selected',
    tags: ['Themes'],
    summary: 'Get global theme',
    description:
      'Returns the globally assigned theme.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: None',
    successDescription: 'Returned if the global theme is returned.',
  })
  .output(ThemeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSettingsThemeThemeKey = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/settings/theme/{themeKey}',
    tags: ['Themes'],
    summary: 'Get theme',
    description:
      'Returns a theme. This includes information about the theme name,\ndescription, and icon.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: None',
    successDescription: 'Returned if the requested theme is returned.',
  })
  .input(v.object({ themeKey: v.string() }))
  .output(ThemeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiSpace = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/space',
    tags: ['Space'],
    summary: 'Create space',
    description:
      "Creates a new space. Note, currently you cannot set space labels when\ncreating a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Create Space(s)' global permission.",
    successDescription: 'Returned if the space is created.',
  })
  .input(SpaceCreateSchema)
  .output(SpaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiSpacePrivate = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/space/_private',
    tags: ['Space'],
    summary: 'Create private space',
    description:
      "Creates a new space that is only visible to the creator. This method is\nthe same as the [Create space](#api-space-post) method with permissions\nset to the current user only. Note, currently you cannot set space\nlabels when creating a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Create Space(s)' global permission.",
    successDescription: 'Returned if the space is created.',
  })
  .input(SpaceCreateSchema)
  .output(SpaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiSpaceSpaceKey = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/space/{spaceKey}',
    tags: ['Space'],
    summary: 'Update space',
    description:
      "Updates the name, description, or homepage of a space.\n\n-   For security reasons, permissions cannot be updated via the API and\nmust be changed via the user interface instead.\n-   Currently you cannot set space labels when updating a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
    successDescription: 'Returned if the space is updated.',
  })
  .input(
    v.object({
      spaceKey: v.string(),
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
          v.description('The updated name of the space.'),
        ),
      ),
      description: v.optional(SpaceDescriptionCreateSchema),
      homepage: v.optional(
        v.pipe(v.nullable(v.object({})), v.description('The updated homepage for this space')),
      ),
      type: v.optional(v.pipe(v.string(), v.description('The updated type for this space.'))),
      status: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The updated status for this space.')),
      ),
    }),
  )
  .output(SpaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiSpaceSpaceKey = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/space/{spaceKey}',
    tags: ['Space'],
    summary: 'Delete space',
    description:
      "Permanently deletes a space without sending it to the trash. Note, the space will be deleted in a long running task.\nTherefore, the space may not be deleted yet when this method has\nreturned. Clients should poll the status link that is returned in the\nresponse until the task completes.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
    successStatus: 202,
    successDescription: 'Returns a pointer to the status of the space deletion task.',
  })
  .input(v.object({ spaceKey: v.string() }))
  .output(LongTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiSpaceSpaceKeyPermission = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/space/{spaceKey}/permission',
    tags: ['Space permissions'],
    summary: 'Add new permission to space',
    description:
      "Adds new permission to space.\n\nIf the permission to be added is a group permission, the group can be identified\nby its group name or group id.\n\nNote: Apps cannot access this REST resource - including when utilizing user impersonation.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
    successDescription: 'Returned if the requested content is returned.',
  })
  .input(
    v.object({
      spaceKey: v.string(),
      subject: PermissionSubjectSchema,
      operation: v.object({
        key: v.picklist([
          'administer',
          'archive',
          'copy',
          'create',
          'delete',
          'export',
          'move',
          'purge',
          'purge_version',
          'read',
          'restore',
          'restrict_content',
          'update',
          'use',
        ]),
        target: v.pipe(
          v.picklist(['page', 'blogpost', 'comment', 'attachment', 'space']),
          v.description('The space or content type that the operation applies to.'),
        ),
      }),
      _links: v.optional(GenericLinksSchema),
    }),
  )
  .output(SpacePermissionV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiSpaceSpaceKeyPermissionCustomContent = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/space/{spaceKey}/permission/custom-content',
    tags: ['Space permissions'],
    summary: 'Add new custom content permission to space',
    description:
      "Adds new custom content permission to space.\n\nIf the permission to be added is a group permission, the group can be identified\nby its group name or group id.\n\nNote: Only apps can access this REST resource and only make changes to the respective app permissions.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
    successDescription: 'Returned if the requested content is returned.',
  })
  .input(
    v.object({
      spaceKey: v.string(),
      subject: PermissionSubjectSchema,
      operations: v.array(
        v.object({
          key: v.pipe(
            v.picklist(['read', 'create', 'delete']),
            v.description('The operation type'),
          ),
          target: v.pipe(v.string(), v.description('The custom content type')),
          access: v.pipe(v.boolean(), v.description('Grant or restrict access')),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiSpaceSpaceKeyPermissionId = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/space/{spaceKey}/permission/{id}',
    tags: ['Space permissions'],
    summary: 'Remove a space permission',
    description:
      "Removes a space permission. Note that removing Read Space permission for a user or group will remove all\nthe space permissions for that user or group.\n\nNote: Apps cannot access this REST resource - including when utilizing user impersonation.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
    successStatus: 204,
    successDescription: 'Permission successfully removed.',
  })
  .input(
    v.object({
      spaceKey: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSpaceSpaceKeySettings = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/space/{spaceKey}/settings',
    tags: ['Space settings'],
    summary: 'Get space settings',
    description:
      "Returns the settings of a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space.",
    successDescription: 'Returned if the space settings are returned.',
  })
  .input(v.object({ spaceKey: v.string() }))
  .output(SpaceSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiSpaceSpaceKeySettings = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/space/{spaceKey}/settings',
    tags: ['Space settings'],
    summary: 'Update space settings',
    description:
      'Updates the settings for a space.\n\n**[Permissions](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) required**:\n[`manage/space`](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) permission for the space.\n\n**Note:** To find the display name for each permission ID, call the [Get available space permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) API.',
    successDescription: 'Returned if space settings are updated.',
  })
  .input(
    v.object({
      spaceKey: v.string(),
      routeOverrideEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
          ),
        ),
      ),
      contentMode: v.optional(
        v.pipe(
          v.nullable(v.picklist(['standard', 'compact'])),
          v.description(
            'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
          ),
        ),
      ),
    }),
  )
  .output(SpaceSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSpaceSpaceKeyState = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/space/{spaceKey}/state',
    tags: ['Content states'],
    summary: 'Get space suggested content states',
    description:
      "Get content states that are suggested in the space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space.",
    successDescription:
      'Returned if the requested space exists, and user has space view permission.',
  })
  .input(v.object({ spaceKey: v.string() }))
  .output(
    v.pipe(
      v.array(ContentStateSchema),
      v.description('Space suggested content states that users can choose from'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSpaceSpaceKeyStateSettings = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/space/{spaceKey}/state/settings',
    tags: ['Content states'],
    summary: 'Get content state settings for space',
    description:
      "Get object describing whether content states are allowed at all, if custom content states or space content states\nare restricted, and a list of space content states allowed for the space if they are not restricted.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
    successDescription:
      'Returned if the requested space exists, and user has space admin permission.',
  })
  .input(v.object({ spaceKey: v.string() }))
  .output(ContentStateSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSpaceSpaceKeyStateContent = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/space/{spaceKey}/state/content',
    tags: ['Content states'],
    summary: 'Get content in space with given content state',
    description:
      "Returns all content that has the provided content state in a space.\n\nIf the expand query parameter is used with the `body.export_view` and/or `body.styled_view` properties, then the query limit parameter will be restricted to a maximum value of 25.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space.",
    successDescription: 'Returned if search was successful.',
  })
  .input(
    v.object({
      spaceKey: v.string(),
      'state-id': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(ContentArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSpaceSpaceKeyTheme = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/space/{spaceKey}/theme',
    tags: ['Themes'],
    summary: 'Get space theme',
    description:
      'Returns the theme selected for a space, if one is set. If no space\ntheme is set, this means that the space is inheriting the global look\nand feel settings.\n\n**[Permissions required](https://confluence.atlassian.com/x/_AozKw)**: ‘View’ permission for the space.',
    successDescription: 'Returned if the requested theme is returned.',
  })
  .input(v.object({ spaceKey: v.string() }))
  .output(ThemeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiSpaceSpaceKeyTheme = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/space/{spaceKey}/theme',
    tags: ['Themes'],
    summary: 'Set space theme',
    description:
      "Sets the theme for a space. Note, if you want to reset the space theme to\nthe default Confluence theme, use the 'Reset space theme' method instead\nof this method.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
    successDescription: 'Returned if the theme was set for the space.',
  })
  .input(
    v.object({
      spaceKey: v.string(),
      themeKey: v.pipe(
        v.string(),
        v.description('The key of the theme to be set as the space theme.'),
      ),
    }),
  )
  .output(ThemeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiSpaceSpaceKeyTheme = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/space/{spaceKey}/theme',
    tags: ['Themes'],
    summary: 'Reset space theme',
    description:
      "Resets the space theme. This means that the space will inherit the\nglobal look and feel settings\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
    successStatus: 204,
    successDescription: 'Returned if the theme was reset for the space.',
  })
  .input(v.object({ spaceKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSpaceSpaceKeyWatch = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/space/{spaceKey}/watch',
    tags: ['Content watches'],
    summary: 'Get space watchers',
    description: 'Returns a list of watchers of a space',
    successDescription: 'Returned if watchers list is returned.',
  })
  .input(
    v.object({
      spaceKey: v.string(),
      start: v.optional(v.string()),
      limit: v.optional(v.string()),
    }),
  )
  .output(SpaceWatchArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiSpaceSpaceKeyLabel = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/space/{spaceKey}/label',
    tags: ['Experimental'],
    summary: 'Get Space Labels',
    description:
      'Returns a list of labels associated with a space. Can provide a prefix as well as other filters to\nselect different types of labels.',
    successDescription: 'Returned if the list of labels is returned.',
  })
  .input(
    v.object({
      spaceKey: v.string(),
      prefix: v.optional(v.picklist(['global', 'my', 'team'])),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
    }),
  )
  .output(LabelArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiSpaceSpaceKeyLabel = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/space/{spaceKey}/label',
    tags: ['Experimental'],
    summary: 'Add labels to a space',
    description:
      'Adds labels to a piece of content. Does not modify the existing labels.\n\nNotes:\n\n- Labels can also be added when creating content ([Create content](#api-content-post)).\n- Labels can be updated when updating content ([Update content](#api-content-id-put)).\nThis will delete the existing labels and replace them with the labels in\nthe request.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
    successDescription: 'Returned if the labels are added to the content.',
  })
  .input(v.object({ spaceKey: v.string() }))
  .output(LabelArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiSpaceSpaceKeyLabel = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/space/{spaceKey}/label',
    tags: ['Experimental'],
    summary: 'Remove label from a space',
    successStatus: 204,
    successDescription: 'Returned if the label was successfully deleted.',
  })
  .input(v.object({ spaceKey: v.string(), name: v.string(), prefix: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiTemplate = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/template',
    tags: ['Template'],
    summary: 'Create content template',
    description:
      "Creates a new content template. Note, blueprint templates cannot be created via the REST API.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space to create a space template or 'Confluence Administrator'\nglobal permission to create a global template.",
    successDescription: 'Returned if the template is created.',
  })
  .input(ContentTemplateCreateSchema)
  .output(ContentTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiTemplate = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/template',
    tags: ['Template'],
    summary: 'Update content template',
    description:
      "Updates a content template. Note, blueprint templates cannot be updated\nvia the REST API.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space to update a space template or 'Confluence Administrator'\nglobal permission to update a global template.",
    successDescription: 'Returned if the template is updated.',
  })
  .input(ContentTemplateUpdateSchema)
  .output(ContentTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiTemplateBlueprint = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/template/blueprint',
    tags: ['Template'],
    summary: 'Get blueprint templates',
    description:
      "Returns all templates provided by blueprints. Use this method to retrieve\nall global blueprint templates or all blueprint templates in a space.\n\nNote, all global blueprints are inherited by each space. Space blueprints\ncan be customised without affecting the global blueprints.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space to view blueprints for the space and permission\nto access the Confluence site ('Can use' global permission) to view global blueprints.",
    successDescription: 'Returned if the requested templates are returned.',
  })
  .input(
    v.object({
      spaceKey: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['body', 'body.storage'])),
        ),
      ),
    }),
  )
  .output(BlueprintTemplateArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiTemplatePage = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/template/page',
    tags: ['Template'],
    summary: 'Get content templates',
    description:
      "Returns all content templates. Use this method to retrieve all global\ncontent templates or all content templates in a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space to view space templates and permission to\naccess the Confluence site ('Can use' global permission) to view global templates.",
    successDescription: 'Returned if the requested templates are returned.',
  })
  .input(
    v.object({
      spaceKey: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['body', 'body.storage'])),
        ),
      ),
    }),
  )
  .output(ContentTemplateArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiTemplateContentTemplateId = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/template/{contentTemplateId}',
    tags: ['Template'],
    summary: 'Get content template',
    description:
      "Returns a content template. This includes information about template,\nlike the name, the space or blueprint that the template is in, the body\nof the template, and more.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space to view space templates and permission to\naccess the Confluence site ('Can use' global permission) to view global templates.",
    successDescription: 'Returned if the requested template is returned.',
  })
  .input(
    v.object({
      contentTemplateId: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['body', 'body.storage'])),
        ),
      ),
    }),
  )
  .output(ContentTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiTemplateContentTemplateId = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/template/{contentTemplateId}',
    tags: ['Template'],
    summary: 'Remove template',
    description:
      "Deletes a template. This results in different actions depending on the\ntype of template:\n\n- If the template is a content template, it is deleted.\n- If the template is a modified space-level blueprint template, it reverts\nto the template inherited from the global-level blueprint template.\n- If the template is a modified global-level blueprint template, it reverts\nto the default global-level blueprint template.\n\n Note, unmodified blueprint templates cannot be deleted.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n        'Admin' permission for the space to delete a space template or 'Confluence Administrator'\n        global permission to delete a global template.",
    successStatus: 204,
    successDescription: 'Returned if the template has been successfully been deleted.',
  })
  .input(v.object({ contentTemplateId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiUser = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/user',
    tags: ['Users'],
    summary: 'Get user',
    description:
      "Returns a user. This includes information about the user, such as the\ndisplay name, account ID, profile picture, and more. The information returned may be\nrestricted by the user's profile visibility settings.\n\n**Note:** to add, edit, or delete users in your organization, see the\n[user management REST API](/cloud/admin/user-management/about/).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested user is returned.',
  })
  .input(
    v.object({
      accountId: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
        ),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiUserAnonymous = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/user/anonymous',
    tags: ['Users'],
    summary: 'Get anonymous user',
    description:
      "Returns information about how anonymous users are represented, like the\nprofile picture and display name.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the anonymous user representation is returned.',
  })
  .input(
    v.object({
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('operations')),
        ),
      ),
    }),
  )
  .output(UserAnonymousSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiUserCurrent = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/user/current',
    tags: ['Users'],
    summary: 'Get current user',
    description:
      "Returns the currently logged-in user. This includes information about\nthe user, like the display name, userKey, account ID, profile picture,\nand more.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the current user is returned.',
  })
  .input(
    v.object({
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
        ),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiUserMemberof = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/user/memberof',
    tags: ['Users'],
    summary: 'Get group memberships for user',
    description:
      "Returns the groups that a user is a member of.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested groups are returned.',
  })
  .input(
    v.object({
      accountId: v.string(),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
    }),
  )
  .output(GroupArrayWithLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiUserBulk = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/user/bulk',
    tags: ['Users'],
    summary: 'Get multiple users using ids',
    description:
      "Returns user details for the ids provided in the request.\nCurrently this API returns a maximum of 100 results.\nIf more than 100 account ids are passed in, then the first 100 will be returned.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if, the list of users is returned.',
  })
  .input(
    v.object({
      accountId: v.string(),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
        ),
      ),
    }),
  )
  .output(BulkUserLookupArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiUserWatchContentContentId = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/user/watch/content/{contentId}',
    tags: ['Content watches'],
    summary: 'Get content watch status',
    description:
      "Returns whether a user is watching a piece of content. Choose the user by\ndoing one of the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested watch status is returned.',
  })
  .input(
    v.object({
      contentId: v.string(),
      key: v.optional(v.string()),
      username: v.optional(v.string()),
      accountId: v.optional(v.string()),
    }),
  )
  .output(UserWatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiUserWatchContentContentId = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/user/watch/content/{contentId}',
    tags: ['Content watches'],
    summary: 'Add content watcher',
    description:
      "Adds a user as a watcher to a piece of content. Choose the user by doing\none of the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\nNote, you must add the `X-Atlassian-Token: no-check` header when making a\nrequest, as this operation has XSRF protection.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
    successStatus: 204,
    successDescription:
      'Returned if the watcher was successfully created. No response body is\nreturned.',
  })
  .input(
    v.object({
      contentId: v.string(),
      key: v.optional(v.string()),
      username: v.optional(v.string()),
      accountId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiUserWatchContentContentId = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/user/watch/content/{contentId}',
    tags: ['Content watches'],
    summary: 'Remove content watcher',
    description:
      "Removes a user as a watcher from a piece of content. Choose the user by\ndoing one of the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
    successStatus: 204,
    successDescription:
      'Returned if the watcher was successfully deleted. No response body is\nreturned.',
  })
  .input(
    v.object({
      contentId: v.string(),
      key: v.optional(v.string()),
      username: v.optional(v.string()),
      accountId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiUserWatchLabelLabelName = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/user/watch/label/{labelName}',
    tags: ['Content watches'],
    summary: 'Get label watch status',
    description:
      "Returns whether a user is watching a label. Choose the user by doing one\nof the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested watch status is returned.',
  })
  .input(
    v.object({
      labelName: v.string(),
      key: v.optional(v.string()),
      username: v.optional(v.string()),
      accountId: v.optional(v.string()),
    }),
  )
  .output(UserWatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiUserWatchLabelLabelName = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/user/watch/label/{labelName}',
    tags: ['Content watches'],
    summary: 'Add label watcher',
    description:
      "Adds a user as a watcher to a label. Choose the user by doing one of the\nfollowing:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\nNote, you must add the `X-Atlassian-Token: no-check` header when making a\nrequest, as this operation has XSRF protection.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
    successStatus: 204,
    successDescription:
      'Returned if the watcher was successfully created. No response body is\nreturned.',
  })
  .input(
    v.object({
      labelName: v.string(),
      key: v.optional(v.string()),
      username: v.optional(v.string()),
      accountId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiUserWatchLabelLabelName = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/user/watch/label/{labelName}',
    tags: ['Content watches'],
    summary: 'Remove label watcher',
    description:
      "Removes a user as a watcher from a label. Choose the user by doing one of\nthe following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
    successStatus: 204,
    successDescription:
      'Returned if the watcher was successfully deleted. No response body is\nreturned.',
  })
  .input(
    v.object({
      labelName: v.string(),
      key: v.optional(v.string()),
      username: v.optional(v.string()),
      accountId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiUserWatchSpaceSpaceKey = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/user/watch/space/{spaceKey}',
    tags: ['Content watches'],
    summary: 'Get space watch status',
    description:
      "Returns whether a user is watching a space. Choose the user by\ndoing one of the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested watch status is returned.',
  })
  .input(
    v.object({
      spaceKey: v.string(),
      key: v.optional(v.string()),
      username: v.optional(v.string()),
      accountId: v.optional(v.string()),
    }),
  )
  .output(UserWatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiUserWatchSpaceSpaceKey = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/user/watch/space/{spaceKey}',
    tags: ['Content watches'],
    summary: 'Add space watcher',
    description:
      "Adds a user as a watcher to a space. Choose the user by doing one of the\nfollowing:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\nNote, you must add the `X-Atlassian-Token: no-check` header when making a\nrequest, as this operation has XSRF protection.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
    successStatus: 204,
    successDescription:
      'Returned if the watcher was successfully created. No response body is\nreturned.',
  })
  .input(
    v.object({
      spaceKey: v.string(),
      key: v.optional(v.string()),
      username: v.optional(v.string()),
      accountId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiUserWatchSpaceSpaceKey = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/user/watch/space/{spaceKey}',
    tags: ['Content watches'],
    summary: 'Remove space watch',
    description:
      "Removes a user as a watcher from a space. Choose the user by doing one of\nthe following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
    successStatus: 204,
    successDescription:
      'Returned if the watcher was successfully deleted. No response body is returned.',
  })
  .input(
    v.object({
      spaceKey: v.string(),
      key: v.optional(v.string()),
      username: v.optional(v.string()),
      accountId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiUserEmail = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/user/email',
    tags: ['Users'],
    summary: 'Get user email address',
    description:
      "Returns a user's email address regardless of the user’s profile visibility settings. For Connect apps, this API is only available to apps approved by\nAtlassian, according to these [guidelines](https://community.developer.atlassian.com/t/guidelines-for-requesting-access-to-email-address/27603).\nFor Forge apps, this API only supports access via asApp() requests.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: "Returned if the requested user's email is returned.",
  })
  .input(v.object({ accountId: v.string() }))
  .output(AccountIdEmailRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiUserEmailBulk = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/user/email/bulk',
    tags: ['Users'],
    summary: 'Get user email addresses in batch',
    description:
      "Returns a user's email address regardless of the user’s profile visibility settings. For Connect apps, this API is only available to apps approved by\nAtlassian, according to these [guidelines](https://community.developer.atlassian.com/t/guidelines-for-requesting-access-to-email-address/27603).\nFor Forge apps, this API only supports access via asApp() requests.\n\nAny accounts which are not available will not be included in the result.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the request is successful.',
  })
  .input(
    v.object({
      accountId: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(AccountIdEmailRecordArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestAtlassianConnect1AppModuleDynamic = os
  .route({
    method: 'GET',
    path: '/wiki/rest/atlassian-connect/1/app/module/dynamic',
    tags: ['Dynamic modules'],
    summary: 'Get modules',
    description:
      'Returns all modules registered dynamically by the calling app.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
    successDescription: 'Returned if the request is successful.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestAtlassianConnect1AppModuleDynamic = os
  .route({
    method: 'POST',
    path: '/wiki/rest/atlassian-connect/1/app/module/dynamic',
    tags: ['Dynamic modules'],
    summary: 'Register modules',
    description:
      'Registers a list of modules. For the list of modules that support dynamic registration, see [Dynamic modules](https://developer.atlassian.com/cloud/confluence/dynamic-modules/).\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
    successDescription: 'Returned if the request is successful.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestAtlassianConnect1AppModuleDynamic = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/atlassian-connect/1/app/module/dynamic',
    tags: ['Dynamic modules'],
    summary: 'Remove modules',
    description:
      'Remove all or a list of modules registered by the calling app.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
    successStatus: 204,
    successDescription: 'Returned if the request is successful.',
  })
  .input(
    v.object({
      moduleKey: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiAnalyticsContentContentIdViews = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/analytics/content/{contentId}/views',
    tags: ['Analytics'],
    summary: 'Get views',
    description: 'Get the total number of views a piece of content has.',
    successDescription: 'Returns the total number of views for the content.',
  })
  .input(v.object({ contentId: v.string(), fromDate: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The content ID.')),
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of views for the content.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiAnalyticsContentContentIdViewers = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/analytics/content/{contentId}/viewers',
    tags: ['Analytics'],
    summary: 'Get viewers',
    description: 'Get the total number of distinct viewers a piece of content has.',
    successDescription: 'Returns the total number of distinct viewers for the content.',
  })
  .input(v.object({ contentId: v.string(), fromDate: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The content ID.')),
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of distinct viewers for the content.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiUserUserIdProperty = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/user/{userId}/property',
    tags: ['User properties'],
    summary: 'Get user properties',
    description:
      "Returns the properties for a user as list of property keys. For more information\nabout user properties, see [Confluence entity properties](https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested properties are returned.',
  })
  .input(
    v.object({
      userId: v.string(),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 25 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(25),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
    }),
  )
  .output(UserPropertyKeyArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWikiRestApiUserUserIdPropertyKey = os
  .route({
    method: 'GET',
    path: '/wiki/rest/api/user/{userId}/property/{key}',
    tags: ['User properties'],
    summary: 'Get user property',
    description:
      "Returns the property corresponding to `key` for a user. For more information\nabout user properties, see [Confluence entity properties](https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successDescription: 'Returned if the requested properties are returned.',
  })
  .input(v.object({ userId: v.string(), key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)) }))
  .output(UserPropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWikiRestApiUserUserIdPropertyKey = os
  .route({
    method: 'POST',
    path: '/wiki/rest/api/user/{userId}/property/{key}',
    tags: ['User properties'],
    summary: 'Create user property by key',
    description:
      "Creates a property for a user. For more information  about user properties, see [Confluence entity properties]\n(https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n`Note:` the number of properties which could be created per app in a tenant for each user might be\nrestricted by fixed system limits.\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successStatus: 201,
    successDescription: 'Returned if the user property is created.',
  })
  .input(
    v.object({
      userId: v.string(),
      key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)),
      value: v.pipe(v.partial(v.looseObject({})), v.description('The value of the user property.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWikiRestApiUserUserIdPropertyKey = os
  .route({
    method: 'PUT',
    path: '/wiki/rest/api/user/{userId}/property/{key}',
    tags: ['User properties'],
    summary: 'Update user property',
    description:
      "Updates a property for the given user. Note, you cannot update the key of a user property, only the value.\nFor more information about user properties, see\n[Confluence entity properties](https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successStatus: 204,
    successDescription: 'Returned if the user property is updated.',
  })
  .input(
    v.object({
      userId: v.string(),
      key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)),
      value: v.pipe(v.partial(v.looseObject({})), v.description('The value of the user property.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWikiRestApiUserUserIdPropertyKey = os
  .route({
    method: 'DELETE',
    path: '/wiki/rest/api/user/{userId}/property/{key}',
    tags: ['User properties'],
    summary: 'Delete user property',
    description:
      "Deletes a property for the given user.\nFor more information about user properties, see\n[Confluence entity properties](https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
    successStatus: 204,
    successDescription: 'Returned if the user property is deleted.',
  })
  .input(v.object({ userId: v.string(), key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
