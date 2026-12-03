import { os } from '@orpc/server'
import * as z from 'zod'

export const getQueries = os
  .route({
    method: 'GET',
    path: '/queries',
    tags: ['Networking'],
    summary: 'List query/retrieve operations',
    description:
      'List the identifiers of all the query/retrieve operations on DICOM modalities, as initiated by calls to `/modalities/{id}/query`. The length of this list is bounded by the `QueryRetrieveSize` configuration option of Orthanc. https://book.orthanc-server.com/users/rest.html#performing-query-retrieve-c-find-and-find-with-rest',
  })
  .output(z.any().meta({ description: 'JSON array containing the identifiers' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueriesId = os
  .route({
    method: 'GET',
    path: '/queries/{id}',
    tags: ['Networking'],
    summary: 'List operations on a query',
    description:
      'List the available operations for the query/retrieve operation whose identifier is provided in the URL',
  })
  .input(z.object({ id: z.string() }))
  .output(z.any().meta({ description: 'JSON array containing the list of operations' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQueriesId = os
  .route({
    method: 'DELETE',
    path: '/queries/{id}',
    tags: ['Networking'],
    summary: 'Delete a query',
    description: 'Delete the query/retrieve operation whose identifier is provided in the URL',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueriesIdAnswers = os
  .route({
    method: 'GET',
    path: '/queries/{id}/answers',
    tags: ['Networking'],
    summary: 'List answers to a query',
    description:
      'List the indices of all the available answers resulting from a query/retrieve operation on some DICOM modality, whose identifier is provided in the URL',
  })
  .input(
    z.object({
      id: z.string(),
      expand: z.string().exactOptional(),
      short: z.stringbool().exactOptional(),
      simplify: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z
      .any()
      .meta({
        description:
          'JSON array containing the indices of the answers, or detailed information about the reported answers (if `expand` argument is provided)',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueriesIdAnswersIndex = os
  .route({
    method: 'GET',
    path: '/queries/{id}/answers/{index}',
    tags: ['Networking'],
    summary: 'List operations on an answer',
    description:
      'List the available operations on an answer associated with the query/retrieve operation whose identifier is provided in the URL',
  })
  .input(z.object({ id: z.string(), index: z.string() }))
  .output(z.any().meta({ description: 'JSON array containing the list of operations' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueriesIdAnswersIndexContent = os
  .route({
    method: 'GET',
    path: '/queries/{id}/answers/{index}/content',
    tags: ['Networking'],
    summary: 'Get one answer',
    description:
      'Get the content (DICOM tags) of one answer associated with the query/retrieve operation whose identifier is provided in the URL',
  })
  .input(
    z.object({
      id: z.string(),
      index: z.string(),
      short: z.stringbool().exactOptional(),
      simplify: z.stringbool().exactOptional(),
    }),
  )
  .output(z.any().meta({ description: 'JSON object containing the DICOM tags of the answer' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueriesIdAnswersIndexQueryInstances = os
  .route({
    method: 'POST',
    path: '/queries/{id}/answers/{index}/query-instances',
    tags: ['Networking'],
    summary: 'Query the child instances of an answer',
    description:
      'Issue a second DICOM C-FIND operation, in order to query the child instances associated with one answer to some query/retrieve operation whose identifiers are provided in the URL',
  })
  .input(
    z.object({
      id: z.string(),
      index: z.string(),
      Query: z
        .object({})
        .meta({
          description: 'Associative array containing the filter on the values of the DICOM tags',
        })
        .exactOptional(),
      Timeout: z
        .number()
        .meta({ description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        ID: z
          .object({})
          .meta({ description: 'Identifier of the query, to be used with `/queries/{id}`' })
          .exactOptional(),
        Path: z
          .object({})
          .meta({ description: 'Root path to the query in the REST API' })
          .exactOptional(),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueriesIdAnswersIndexQuerySeries = os
  .route({
    method: 'POST',
    path: '/queries/{id}/answers/{index}/query-series',
    tags: ['Networking'],
    summary: 'Query the child series of an answer',
    description:
      'Issue a second DICOM C-FIND operation, in order to query the child series associated with one answer to some query/retrieve operation whose identifiers are provided in the URL',
  })
  .input(
    z.object({
      id: z.string(),
      index: z.string(),
      Query: z
        .object({})
        .meta({
          description: 'Associative array containing the filter on the values of the DICOM tags',
        })
        .exactOptional(),
      Timeout: z
        .number()
        .meta({ description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        ID: z
          .object({})
          .meta({ description: 'Identifier of the query, to be used with `/queries/{id}`' })
          .exactOptional(),
        Path: z
          .object({})
          .meta({ description: 'Root path to the query in the REST API' })
          .exactOptional(),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueriesIdAnswersIndexQueryStudies = os
  .route({
    method: 'POST',
    path: '/queries/{id}/answers/{index}/query-studies',
    tags: ['Networking'],
    summary: 'Query the child studies of an answer',
    description:
      'Issue a second DICOM C-FIND operation, in order to query the child studies associated with one answer to some query/retrieve operation whose identifiers are provided in the URL',
  })
  .input(
    z.object({
      id: z.string(),
      index: z.string(),
      Query: z
        .object({})
        .meta({
          description: 'Associative array containing the filter on the values of the DICOM tags',
        })
        .exactOptional(),
      Timeout: z
        .number()
        .meta({ description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        ID: z
          .object({})
          .meta({ description: 'Identifier of the query, to be used with `/queries/{id}`' })
          .exactOptional(),
        Path: z
          .object({})
          .meta({ description: 'Root path to the query in the REST API' })
          .exactOptional(),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueriesIdAnswersIndexRetrieve = os
  .route({
    method: 'POST',
    path: '/queries/{id}/answers/{index}/retrieve',
    tags: ['Networking'],
    summary: 'Retrieve one answer',
    description:
      'Start a C-MOVE SCU command as a job, in order to retrieve one answer associated with the query/retrieve operation whose identifiers are provided in the URL: https://book.orthanc-server.com/users/rest.html#performing-retrieve-c-move',
  })
  .input(
    z.object({
      id: z.string(),
      index: z.string(),
      Asynchronous: z
        .boolean()
        .meta({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        })
        .exactOptional(),
      Full: z
        .boolean()
        .meta({
          description:
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        })
        .exactOptional(),
      Permissive: z
        .boolean()
        .meta({ description: 'If `true`, ignore errors during the individual steps of the job.' })
        .exactOptional(),
      Priority: z
        .number()
        .meta({
          description:
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        })
        .exactOptional(),
      Simplify: z
        .boolean()
        .meta({
          description:
            'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
        })
        .exactOptional(),
      Synchronous: z
        .boolean()
        .meta({
          description:
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        })
        .exactOptional(),
      TargetAet: z
        .string()
        .meta({
          description:
            'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
        })
        .exactOptional(),
      Timeout: z
        .number()
        .meta({ description: 'Timeout for the C-MOVE command, in seconds' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        ID: z
          .string()
          .meta({ description: 'In asynchronous mode, identifier of the job' })
          .exactOptional(),
        Path: z
          .string()
          .meta({ description: 'In asynchronous mode, path to access the job in the REST API' })
          .exactOptional(),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueriesIdLevel = os
  .route({
    method: 'GET',
    path: '/queries/{id}/level',
    tags: ['Networking'],
    summary: 'Get level of original query',
    description:
      'Get the query level (value of the `QueryRetrieveLevel` tag) of the query/retrieve operation whose identifier is provided in the URL',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueriesIdModality = os
  .route({
    method: 'GET',
    path: '/queries/{id}/modality',
    tags: ['Networking'],
    summary: 'Get modality of original query',
    description:
      'Get the identifier of the DICOM modality that was targeted by the query/retrieve operation whose identifier is provided in the URL',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueriesIdQuery = os
  .route({
    method: 'GET',
    path: '/queries/{id}/query',
    tags: ['Networking'],
    summary: 'Get original query arguments',
    description:
      'Get the original DICOM filter associated with the query/retrieve operation whose identifier is provided in the URL',
  })
  .input(
    z.object({
      id: z.string(),
      short: z.stringbool().exactOptional(),
      simplify: z.stringbool().exactOptional(),
    }),
  )
  .output(z.any().meta({ description: 'Content of the original query' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueriesIdRetrieve = os
  .route({
    method: 'POST',
    path: '/queries/{id}/retrieve',
    tags: ['Networking'],
    summary: 'Retrieve all answers',
    description:
      'Start a C-MOVE SCU command as a job, in order to retrieve all the answers associated with the query/retrieve operation whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#performing-retrieve-c-move',
  })
  .input(
    z.object({
      id: z.string(),
      Asynchronous: z
        .boolean()
        .meta({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        })
        .exactOptional(),
      Full: z
        .boolean()
        .meta({
          description:
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        })
        .exactOptional(),
      Permissive: z
        .boolean()
        .meta({ description: 'If `true`, ignore errors during the individual steps of the job.' })
        .exactOptional(),
      Priority: z
        .number()
        .meta({
          description:
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        })
        .exactOptional(),
      Simplify: z
        .boolean()
        .meta({
          description:
            'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
        })
        .exactOptional(),
      Synchronous: z
        .boolean()
        .meta({
          description:
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        })
        .exactOptional(),
      TargetAet: z
        .string()
        .meta({
          description:
            'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
        })
        .exactOptional(),
      Timeout: z
        .number()
        .meta({ description: 'Timeout for the C-MOVE command, in seconds' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        ID: z
          .string()
          .meta({ description: 'In asynchronous mode, identifier of the job' })
          .exactOptional(),
        Path: z
          .string()
          .meta({ description: 'In asynchronous mode, path to access the job in the REST API' })
          .exactOptional(),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
