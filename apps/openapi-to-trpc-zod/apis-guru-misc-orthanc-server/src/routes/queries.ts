import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const queriesRouter = t.router({
  getQueries: t.procedure
    .output(z.any().meta({ description: 'JSON array containing the identifiers' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueriesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.any().meta({ description: 'JSON array containing the list of operations' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueriesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueriesIdAnswers: t.procedure
    .input(
      z.object({
        expand: z.string().exactOptional(),
        short: z.boolean().exactOptional(),
        simplify: z.boolean().exactOptional(),
        id: z.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueriesIdAnswersIndex: t.procedure
    .input(z.object({ id: z.string(), index: z.string() }))
    .output(z.any().meta({ description: 'JSON array containing the list of operations' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueriesIdAnswersIndexContent: t.procedure
    .input(
      z.object({
        short: z.boolean().exactOptional(),
        simplify: z.boolean().exactOptional(),
        id: z.string(),
        index: z.string(),
      }),
    )
    .output(z.any().meta({ description: 'JSON object containing the DICOM tags of the answer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdAnswersIndexQueryInstances: t.procedure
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
          .meta({
            description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdAnswersIndexQuerySeries: t.procedure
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
          .meta({
            description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdAnswersIndexQueryStudies: t.procedure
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
          .meta({
            description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdAnswersIndexRetrieve: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueriesIdLevel: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueriesIdModality: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueriesIdQuery: t.procedure
    .input(
      z.object({
        short: z.boolean().exactOptional(),
        simplify: z.boolean().exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.any().meta({ description: 'Content of the original query' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdRetrieve: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
