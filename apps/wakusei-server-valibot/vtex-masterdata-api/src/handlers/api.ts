import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreatenewdocumentSchema,
  GetdataentityfieldsSchema,
  GetversionSchema,
  ListdataentitySchema,
  ListversionSchema,
  PutversionSchema,
  UsingfiltersSchema,
} from '../components'

export const getApiDataentities = os
  .route({
    method: 'GET',
    path: '/api/dataentities',
    tags: ['Data Entities'],
    summary: 'List data entities',
    description:
      'Retrieves the list of existing data entities in the store.\r\n\r\n### Response status code\r\n\r\n1. Status Code `403`: Access not allowed\r\n2. Status Code `200`: Retrieves data entity list\r\n\r\n> All headers listed below are required.',
  })
  .output(v.array(ListdataentitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesAcronym = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{acronym}',
    tags: ['Data Entities'],
    summary: 'Get data entity structure',
    description:
      'Returns the data entity structure with its respective fields and data type.\r\n\r\n### Response status code\r\n\r\n1. Status Code `403`: Access not allowed\r\n2. Status Code `200`: Retrieves data entity structure\r\n\r\n> All headers listed below are required.',
  })
  .input(v.object({ acronym: v.optional(v.string(), '{{acronym}}') }))
  .output(GetdataentityfieldsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDataentitiesAcronymDocuments = os
  .route({
    method: 'POST',
    path: '/api/dataentities/{acronym}/documents',
    tags: ['Documents'],
    summary: 'Create new document',
    description: 'Creates documents through a JSON object where the key is the name of the field.',
  })
  .input(v.object({ acronym: v.optional(v.string(), '{{acronym}}') }))
  .output(CreatenewdocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDataentitiesAcronymDocuments = os
  .route({
    method: 'PUT',
    path: '/api/dataentities/{acronym}/documents',
    tags: ['Documents'],
    summary: 'Create or update entire document',
  })
  .input(v.object({ acronym: v.optional(v.string(), '{{acronym}}') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiDataentitiesAcronymDocuments = os
  .route({
    method: 'PATCH',
    path: '/api/dataentities/{acronym}/documents',
    tags: ['Documents'],
    summary: 'Create or update partial document',
  })
  .input(v.object({ acronym: v.optional(v.string(), '{{acronym}}') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesAcronymDocumentsId = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{acronym}/documents/{id}',
    tags: ['Documents'],
    summary: 'Get document',
    description:
      'Retrieves a document.\r\n\r\nAssign the `_fields` parameter in the query string to retrieve the desired fields. If you want to return all the fields use `_fields=_all`.',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      id: v.optional(v.string(), '{{id}}'),
    }),
  )
  .output(UsingfiltersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDataentitiesAcronymDocumentsId = os
  .route({
    method: 'PUT',
    path: '/api/dataentities/{acronym}/documents/{id}',
    tags: ['Documents'],
    summary: 'Update entire document',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      id: v.optional(v.string(), '{{id}}'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDataentitiesAcronymDocumentsId = os
  .route({
    method: 'DELETE',
    path: '/api/dataentities/{acronym}/documents/{id}',
    tags: ['Documents'],
    summary: 'Delete document',
    description: 'It allows to delete a document.',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      id: v.optional(v.string(), '{{id}}'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiDataentitiesAcronymDocumentsId = os
  .route({
    method: 'PATCH',
    path: '/api/dataentities/{acronym}/documents/{id}',
    tags: ['Documents'],
    summary: 'Update partial document',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      id: v.optional(v.string(), '{{id}}'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDataentitiesAcronymDocumentsIdClusters = os
  .route({
    method: 'POST',
    path: '/api/dataentities/{acronym}/documents/{id}/clusters',
    tags: ['Clusters'],
    summary: 'Validate Document by Clusters',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      id: v.optional(v.string(), '{{id}}'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDataentitiesAcronymDocumentsIdScore = os
  .route({
    method: 'PUT',
    path: '/api/dataentities/{acronym}/documents/{id}/score',
    tags: ['Score'],
    summary: 'Put scores',
    description: 'It allows punctuate in more than one field and more than one key.',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      id: v.optional(v.string(), '{{id}}'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDataentitiesAcronymDocumentsIdScoreFieldName = os
  .route({
    method: 'PUT',
    path: '/api/dataentities/{acronym}/documents/{id}/score/{field-name}',
    tags: ['Score'],
    summary: 'Put score by field',
    description: 'It allows to punctuate in a specific field.',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      id: v.optional(v.string(), '{{id}}'),
      'field-name': v.optional(v.string(), '{{field-name}}'),
      key: v.string(),
      point: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      until: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDataentitiesAcronymDocumentsIdScoreFieldName = os
  .route({
    method: 'DELETE',
    path: '/api/dataentities/{acronym}/documents/{id}/score/{field-name}',
    tags: ['Score'],
    summary: 'Delete score by field',
    description: 'Allows you to remove a key from a specific field.',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      id: v.optional(v.string(), '{{id}}'),
      'field-name': v.optional(v.string(), '{{field-name}}'),
      key: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesAcronymDocumentsIdVersions = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{acronym}/documents/{id}/versions',
    tags: ['Versions'],
    summary: 'List versions',
    description: 'Allows to list the versions of a document.',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      id: v.optional(v.string(), '{{id}}'),
    }),
  )
  .output(v.array(ListversionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesAcronymDocumentsIdVersionsVersionId = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{acronym}/documents/{id}/versions/{versionId}',
    tags: ['Versions'],
    summary: 'Get version',
    description: 'Returns the version of a document.',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      id: v.optional(v.string(), '{{id}}'),
      versionId: v.optional(v.string(), '{{versionId}}'),
    }),
  )
  .output(GetversionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDataentitiesAcronymDocumentsIdVersionsVersionId = os
  .route({
    method: 'PUT',
    path: '/api/dataentities/{acronym}/documents/{id}/versions/{versionId}',
    tags: ['Versions'],
    summary: 'Put version',
    description: 'Updates document with version values.',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      id: v.optional(v.string(), '{{id}}'),
      versionId: v.optional(v.string(), '{{versionId}}'),
    }),
  )
  .output(PutversionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDataentitiesAcronymDocumentsIdFieldAttachments = os
  .route({
    method: 'POST',
    path: '/api/dataentities/{acronym}/documents/{id}/{field}/attachments',
    tags: ['Attachments'],
    summary: 'Save attachment',
    description:
      'This API allows you to save a file in a field of type `File`.\n\r\n\rWhen using in javascript, you must add the header `content-type` with value `multipart/form-data;`\n\r\n\rYou can upload more than one file. Just add a new field in the `form-data` with type `File`.',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      id: v.optional(v.string(), '{{id}}'),
      field: v.optional(v.string(), '{{field}}'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{acronym}/documents/{id}/{field}/attachments/{file-name}',
    tags: ['Attachments'],
    summary: 'Retrieve attachment',
    description:
      'Use this API to retrieve a file.\r\n\r\nBe sure to include the file extension in the name. Like in this example:\r\n```\r\n/dataentities/CL/documents/123/file/attachments/image.png\r\n```',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      id: v.optional(v.string(), '{{id}}'),
      field: v.optional(v.string(), '{{field}}'),
      'file-name': v.optional(v.string(), '{{file-name}}'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesAcronymScroll = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{acronym}/scroll',
    tags: ['Scroll'],
    summary: 'Scroll documents',
    description:
      'Scrolls through documents according to the query parameter filters.\n\r\n\r> Avoid sending too many requests with wildcards (`*`) in the search parameters or that use the `keyword` parameter. This may lead to this endpoint being temporarily blocked for your account. If this happens you will receive an error with status code `429`.\n\r\n\rUse all the features of `search` API to perform filters.\r\n\r\nIn the first request, the `X-VTEX-MD-TOKEN` token will be obtained in the header. This token must be passed to the next request in the query string `_token` parameter. The token has a timeout of 10 minutes, which refreshes after each request.\r\n\r\n**ATTENTION:** To inform the number of documents per request, use the query string parameter `_size`, which has the maximum value of 1000.\r\n\r\nAfter the token is obtained it is no longer necessary to send the filter or document size per page parameters. You only need to resend the token until the document collection is empty.\r\n\r\n### First request example:\r\n```\r\n/dataentities/CL/scroll?isCluster=true&_size=250&_fields=email,firstName\r\n```\r\n\r\nAfter the first request, retrieve the token in the header `X-VTEX-MD-TOKEN` and make the next requests.\r\n\r\n### Example of subsequent requests:\r\n```\r\n/dataentities/CL/scroll?_token=tokenvalueexample\r\n```',
  })
  .input(v.object({ acronym: v.optional(v.string(), '{{acronym}}') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataentitiesAcronymSearch = os
  .route({
    method: 'GET',
    path: '/api/dataentities/{acronym}/search',
    tags: ['Search'],
    summary: 'Search documents',
    description:
      'Search documents by the query parameters described below.\n\r\n\r> Avoid sending too many requests with wildcards (`*`) in the search parameters or that use the `keyword` parameter. This may lead to this endpoint being temporarily blocked for your account. If this happens you will receive an error with status code `503`.',
    successDescription:
      'Use this endpoint to search Master Data v1 documents with highly customizable filters.\r\n\r\n## Headers\r\n\r\n| Name |  |\r\n| -------- | -------- |\r\n| Content-Type | application/json |\r\n| Accept | application/vnd.vtex.ds.v10+json |\r\n| x-vtex-api-appKey | App Key |\r\n| x-vtex-api-appToken | App Token |\r\n| REST-Range | Defines the collection of documents to be returned. A range within the collection limited by 100 documents per query. |\r\n\r\n\r\n## Querystring\r\n\r\n> Learn more about [Master Data v1 search queries](https://developers.vtex.com/vtex-rest-api/docs/how-the-queries-in-master-data-v1-work).\r\n\r\n| Attribute | What it does |\r\n| -------- | -------- |\r\n| _fields | Fields that will be returned by document |\r\n| _where | Specification of filters |\r\n| _keyword | Search in all fields marked as searchable |\r\n| _sort | Sort order |\r\n\r\n## How to fill the querystring attributes\r\n\r\n1. _fields: Use the field names separated by commas. Ex. `_fields=email,firstName,document`.\r\n2. _where: See the query examples below to learn how to use filters.\r\n3. _keyword: Enter the value you want to query. Use quotes for a partial query. Ex. `_keyword=Maria` or `_keyword=*Maria*`\r\n4. _sort: Use `ASC` value to sort ascending or `DESC` value to sort descending. Ex. `_sort=firstName ASC`.\r\n5. If you want to fetch all fields use the `_all` parameter in the list of response fields. Ex: `_fields=_all`\r\n\r\n\r\n## Query Examples:\r\n\r\n\r\n### Simple filter\r\n\r\n```\r\n/dataentities/CL/search?email=my@email.com\r\n```\r\n\r\n### Complex filter\r\n\r\n```\r\n/dataentities/CL/search?_where=(firstName=Jon OR lastName=Smith) OR (createdIn between 2001-01-01 AND 2016-01-01)\r\n```\r\n\r\n### Filter by range\r\n\r\n#### Date Range\r\n\r\n```\r\n/dataentities/CL/search?_where=createdIn between 2001-01-01 AND 2016-01-01\r\n```\r\n\r\n#### Range numeric fields\r\n\r\n```\r\n/dataentities/CL/search?_where=age between 18 AND 25\r\n```\r\n\r\n### Partial filter\r\n\r\n```\r\n/dataentities/CL/search?firstName=*Maria*\r\n```\r\n\r\n### Filter for null values\r\n\r\n```\r\n/dataentities/CL/search?_where=firstName is null\r\n```\r\n\r\n### Filter for non-null values\r\n\r\n```\r\n/dataentities/CL/search?_where=firstName is not null\r\n```\r\n\r\n### Filter for difference\r\n```\r\n/dataentities/CL/search?_where=firstName<>maria\r\n```\r\n\r\n### Filter greater than or less than\r\n```\r\n/dataentities/CL/search?_where=number>5\r\n/dataentities/CL/search?_where=date<2001-01-01\r\n```',
  })
  .input(
    v.object({
      acronym: v.optional(v.string(), '{{acronym}}'),
      _fields: v.optional(v.optional(v.string(), 'email,firstName,document')),
      _where: v.optional(v.optional(v.string(), 'firstName is not null')),
      _schema: v.optional(v.optional(v.string(), '{{schema}}')),
      _keyword: v.optional(v.optional(v.string(), 'String to search')),
      _sort: v.optional(v.optional(v.string(), 'firstName ASC')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
