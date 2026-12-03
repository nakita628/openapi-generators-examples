import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AnnotationsSchema,
  ColumnBoundSchema,
  CustomOutputPostSchema,
  DocumentModelGetSchema,
  EnrichmentModelPostSchema,
  FilterModelSchema,
  LinesSchema,
  SectionAtomSchema,
  StateModelGetSchema,
  StatusDataModelSchema,
  TimingsModelGetSchema,
  WorkflowModelSchema,
} from '../components'

export const postDocuments = os
  .route({
    method: 'POST',
    path: '/documents/',
    tags: ['documents'],
    summary: 'Upload a new document',
    description:
      'This endpoint is a simplified version of the upload document to inbox one - synchronous mode.\n\nThe upload file will be upload to the given inbox if provided, else fallback to the **invoice** inbox.\nThe file will be processed synchronously, ie the request will blocks until the document was processed\n*or* until it timeout; in this case the document might **not** be correctly processed.\n\n\nFor a more reliable processing use the /documents/{inbox_id} endpoint in async mode\n\n\n**Permission required:** upload',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsCustomOutput = os
  .route({
    method: 'POST',
    path: '/documents/custom_output',
    tags: ['documents'],
    summary: 'Generate custom output for documents',
    description:
      'Using the provided filter on documents, will generate a custom output.\n\n**Note:** only excel output is supported at the moment.\n\n**Permission required:** review',
    successDescription: 'File Attached',
  })
  .input(CustomOutputPostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsEnrich = os
  .route({
    method: 'POST',
    path: '/documents/enrich',
    tags: ['documents'],
    successDescription: 'Success',
  })
  .input(EnrichmentModelPostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsFileQueryDataType = os
  .route({
    method: 'POST',
    path: '/documents/file_query/{data_type}',
    tags: ['documents'],
    successDescription: 'Success',
  })
  .input(type({ data_type: type('string'), 'document_ids?': type('string[]') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsQueryQueryType = os
  .route({
    method: 'POST',
    path: '/documents/query/{query_type}',
    tags: ['documents'],
    successDescription: 'Success',
  })
  .input(
    type({
      query_type: type('string'),
      'filter?': FilterModelSchema,
      'type?': type(
        "'inbox' | 'get-todo-count' | 'get-todo-escalated-count' | 'get-oldest-todo' | 'get-oldest-escalated-todo' | 'get-finished-me' | 'get-finished-team' | 'next-document' | 'prev-document' | 'get-next-uuid' | 'avg-time'",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentId = os
  .route({
    method: 'GET',
    path: '/documents/{document_id}',
    tags: ['documents'],
    summary: 'Get the document',
    description:
      'Simple endpoint that will fetch the given document\n\n**Permission required:** review',
  })
  .input(type({ document_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocumentsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/documents/{document_id}',
    tags: ['documents'],
    summary: 'Delete the document',
    description:
      'how parameter: if how == "FULL", we delete the entire document, including its source files\nif how == "SOURCE_FILES", we only remove the (source) files and we set the archived flag. In practice this means\nall information in the database (json) remains available, but you can no longer download / visualise the original document.\n\n**WARNING** The removal (of source files and in the database) is permanent\n\n\n**Permission required:** review',
    successDescription: 'Success',
  })
  .input(type({ document_id: type('string'), 'how?': type("'FULL' | 'SOURCE_FILES'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsDocumentIdCompareVersions = os
  .route({
    method: 'POST',
    path: '/documents/{document_id}/compare_versions',
    tags: ['documents'],
    successDescription: 'Success',
  })
  .input(
    type({
      document_id: type('string'),
      cmp_version_1: type('string'),
      cmp_version_2: type('string'),
      name: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentIdCustomOutput = os
  .route({
    method: 'GET',
    path: '/documents/{document_id}/custom_output',
    tags: ['documents'],
    summary: 'Get custom output formatted document',
    description:
      'If you have a custom output configured (this is set by contract.fit team), This allows you to\nget the custom output formatted document.\n\n\n**Permission required:** review',
    successDescription: 'Success',
  })
  .input(type({ document_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsDocumentIdFeedback = os
  .route({
    method: 'POST',
    path: '/documents/{document_id}/feedback',
    tags: ['documents'],
    summary: 'Submit a feedback',
    description:
      'Send a feedback for the given document and optionally evaluate.\n\nWhen a document is to be reviewed, this endpoint is used to send the user feedback.\n\n**Permission required:** submit',
    successDescription: 'Success',
  })
  .input(
    type({
      document_id: type('string'),
      'annotations?': AnnotationsSchema,
      'cmp_version?': type('string'),
      'evaluate?': type('boolean'),
      'lines?': LinesSchema,
      'name?': type('string'),
      'sections?': type(SectionAtomSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentIdLastVersion = os
  .route({
    method: 'GET',
    path: '/documents/{document_id}/last_version',
    tags: ['documents'],
    summary: 'Get latest version',
    description:
      'Get the latest possible version for this document, optionally with constraints on the source or name\n\n**Permission required:** review',
  })
  .input(
    type({
      document_id: type('string'),
      'name?': type('string'),
      'source?': type('string'),
      'is_evaluated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentIdOriginalFile = os
  .route({
    method: 'GET',
    path: '/documents/{document_id}/original_file',
    tags: ['documents'],
    summary: 'Get document original file',
    description:
      'Return the document original file, as attachment.\n\n**Permission required:** review',
    successDescription: 'File attached',
  })
  .input(type({ document_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentIdPagePageRange = os
  .route({
    method: 'GET',
    path: '/documents/{document_id}/page/{page_range}',
    tags: ['documents'],
    successDescription: 'Success',
  })
  .input(type({ page_range: type('string'), document_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentIdPageThumbnailPageRange = os
  .route({
    method: 'GET',
    path: '/documents/{document_id}/page_thumbnail/{page_range}',
    tags: ['documents'],
    successDescription: 'Success',
  })
  .input(type({ document_id: type('string'), page_range: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsDocumentIdProcessTableAnnotation = os
  .route({
    method: 'POST',
    path: '/documents/{document_id}/process_table_annotation',
    tags: ['documents'],
    summary: 'Process a table-level annotation',
    description:
      'A fast and convenient annotation tool that converts a table-level annotation to cell-level feedback.\n\n**Permission required:** review',
    successDescription: 'Success',
  })
  .input(
    type({
      document_id: type('string'),
      'bottom_right?': type('number.integer[]').and(type('unknown[] == 3')),
      'columns?': type(ColumnBoundSchema).array(),
      'first_row_y_bounds?': type('number.integer[]').and(type('unknown[] == 2')),
      'header_bottom_y?': type('number.integer'),
      'name?': type('string'),
      'top_left?': type('number.integer[]').and(type('unknown[] == 3')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsDocumentIdReprocess = os
  .route({
    method: 'POST',
    path: '/documents/{document_id}/reprocess',
    tags: ['documents'],
    summary: 'Schedule document reprocessing',
    description:
      'This endpoint schedules (async) reprocessing for the given document;\nit will call the async processing with the given desired version name,\nsimilar to the async document upload but skipping OCR.\nIt works asynchronously, so results need to be consulted by a separate call (or webhook)\n\n\n**Permission required:** upload',
    successDescription: 'Success',
  })
  .input(
    type({
      document_id: type('string'),
      'name?': type('string'),
      'reviewer?': type("'Human' | 'Machine'"),
    }),
  )
  .output(DocumentModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentIdReversePageRange = os
  .route({
    method: 'GET',
    path: '/documents/{document_id}/reverse/{page_range}',
    tags: ['documents'],
    successDescription: 'Success',
  })
  .input(type({ page_range: type('string'), document_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsDocumentIdStatusData = os
  .route({
    method: 'POST',
    path: '/documents/{document_id}/status_data',
    tags: ['documents'],
    summary: 'Update document status',
    description:
      'Update the given document status data with the request user and date.\n\nEach document defines some status:\n- lock\n- escalate\n- reject\n- delete\n- archive\n- submitted\n\nThese fields have 3 attributes:\n- status true / false\n- since: datetime (UTC)\n- by: user ID\n\nBy calling this endpoint you can update the given status data with the request user\n(the one authenticated) and the current datetime.\n**Note** : You cannot pass a user in the request nor a datetime\n\n**Permission required:** review',
    successDescription: 'Success',
  })
  .input(
    type({
      document_id: type('string'),
      'escalate?': StateModelGetSchema,
      'last_version?': type('string'),
      'lock?': StateModelGetSchema,
      'opened_by?': StateModelGetSchema,
      'reject?': StateModelGetSchema,
      'status_data?': StatusDataModelSchema,
      'submitted?': StateModelGetSchema,
      'timings?': TimingsModelGetSchema,
    }),
  )
  .output(DocumentModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentIdText = os
  .route({
    method: 'GET',
    path: '/documents/{document_id}/text',
    tags: ['documents'],
    summary: 'Get the document text',
    description:
      'Return the optimal text for the document; will either be the OCR text, the native text,\nthe raw text or a translated version.\n\nTo ease the data volume from the DB, we lazy load only the relevant text for the document.\n\n**Permission required:** review',
  })
  .input(type({ document_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentIdWorkflow = os
  .route({
    method: 'GET',
    path: '/documents/{document_id}/workflow',
    tags: ['documents'],
    summary: 'Get the document Workflow',
    description: '**WARNING experimental use only**\n\n\n**Permission required:** upload',
    successDescription: 'Success',
  })
  .input(type({ document_id: type('string') }))
  .output(WorkflowModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsInboxId = os
  .route({
    method: 'POST',
    path: '/documents/{inbox_id}',
    tags: ['documents'],
    summary: 'Upload a new doc to the inbox',
    description:
      'This endpoint uploads a new file to the given inbox and will process the file.\n\n## Upload mode: sync\n\nWhen sync=true (default), the call will block and wait for the processing to complete.\n\nIf you have a custom output configured (this is set by contract.fit team),\npassing mimetype *application/vnd.cf.custom* will allow you to get the custom output formatted result\n\nSince it might yield inconsistent results if a timeout is raised while waiting,\nit is recommended to use the **async** mode.\n\n## Upload mode: async\n\nWhen sync=false, the call will schedule the processing and return without waiting for completion.\nIt will return the document ID, so that the processed document can be retrieved at a later date.\n\n**Permission required:** upload',
    successDescription: 'Success',
  })
  .input(type({ inbox_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDocumentsInboxIdCopyInbox = os
  .route({
    method: 'PATCH',
    path: '/documents/{inbox_id}/copy_inbox',
    tags: ['documents'],
    summary: 'Copy documents to another inbox',
    description:
      'Copy documents in the provided list to another inbox.\n\nIf the destination inbox is the same as the original inbox, the request will be aborted, no duplicates\nwill be created\n\n\n**Permission required:** review',
    successDescription: 'Success',
  })
  .input(type({ inbox_id: type('string'), 'document_ids?': type('string[]') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDocumentsInboxIdMoveInbox = os
  .route({
    method: 'PATCH',
    path: '/documents/{inbox_id}/move_inbox',
    tags: ['documents'],
    summary: 'Move documents to another inbox',
    description:
      'Move documents in the provided list to another inbox.\n\nIf the destination inbox is the same as the original inbox, the request will be aborted.\n\n\n**Permission required:** review',
    successDescription: 'Success',
  })
  .input(type({ inbox_id: type('string'), 'document_ids?': type('string[]') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
