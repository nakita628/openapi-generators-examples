import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const queriesRouter = t.router({
  getQueries: t.procedure
    .output(v.pipe(v.any(), v.description('JSON array containing the identifiers')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueriesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.pipe(v.any(), v.description('JSON array containing the list of operations')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueriesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueriesIdAnswers: t.procedure
    .input(
      v.object({
        expand: v.optional(v.string()),
        short: v.optional(v.boolean()),
        simplify: v.optional(v.boolean()),
        id: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.any(),
        v.description(
          'JSON array containing the indices of the answers, or detailed information about the reported answers (if `expand` argument is provided)',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueriesIdAnswersIndex: t.procedure
    .input(v.object({ id: v.string(), index: v.string() }))
    .output(v.pipe(v.any(), v.description('JSON array containing the list of operations')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueriesIdAnswersIndexContent: t.procedure
    .input(
      v.object({
        short: v.optional(v.boolean()),
        simplify: v.optional(v.boolean()),
        id: v.string(),
        index: v.string(),
      }),
    )
    .output(v.pipe(v.any(), v.description('JSON object containing the DICOM tags of the answer')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdAnswersIndexQueryInstances: t.procedure
    .input(
      v.object({
        id: v.string(),
        index: v.string(),
        Query: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Associative array containing the filter on the values of the DICOM tags',
            ),
          ),
        ),
        Timeout: v.optional(
          v.pipe(
            v.number(),
            v.description('Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)'),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            ID: v.pipe(
              v.object({}),
              v.description('Identifier of the query, to be used with `/queries/{id}`'),
            ),
            Path: v.pipe(v.object({}), v.description('Root path to the query in the REST API')),
          }),
        ),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdAnswersIndexQuerySeries: t.procedure
    .input(
      v.object({
        id: v.string(),
        index: v.string(),
        Query: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Associative array containing the filter on the values of the DICOM tags',
            ),
          ),
        ),
        Timeout: v.optional(
          v.pipe(
            v.number(),
            v.description('Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)'),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            ID: v.pipe(
              v.object({}),
              v.description('Identifier of the query, to be used with `/queries/{id}`'),
            ),
            Path: v.pipe(v.object({}), v.description('Root path to the query in the REST API')),
          }),
        ),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdAnswersIndexQueryStudies: t.procedure
    .input(
      v.object({
        id: v.string(),
        index: v.string(),
        Query: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Associative array containing the filter on the values of the DICOM tags',
            ),
          ),
        ),
        Timeout: v.optional(
          v.pipe(
            v.number(),
            v.description('Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)'),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            ID: v.pipe(
              v.object({}),
              v.description('Identifier of the query, to be used with `/queries/{id}`'),
            ),
            Path: v.pipe(v.object({}), v.description('Root path to the query in the REST API')),
          }),
        ),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdAnswersIndexRetrieve: t.procedure
    .input(
      v.object({
        id: v.string(),
        index: v.string(),
        Asynchronous: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            ),
          ),
        ),
        Full: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            ),
          ),
        ),
        Permissive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If `true`, ignore errors during the individual steps of the job.'),
          ),
        ),
        Priority: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            ),
          ),
        ),
        Simplify: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
            ),
          ),
        ),
        Synchronous: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            ),
          ),
        ),
        TargetAet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
            ),
          ),
        ),
        Timeout: v.optional(
          v.pipe(v.number(), v.description('Timeout for the C-MOVE command, in seconds')),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
            Path: v.pipe(
              v.string(),
              v.description('In asynchronous mode, path to access the job in the REST API'),
            ),
          }),
        ),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueriesIdLevel: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueriesIdModality: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueriesIdQuery: t.procedure
    .input(
      v.object({
        short: v.optional(v.boolean()),
        simplify: v.optional(v.boolean()),
        id: v.string(),
      }),
    )
    .output(v.pipe(v.any(), v.description('Content of the original query')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdRetrieve: t.procedure
    .input(
      v.object({
        id: v.string(),
        Asynchronous: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            ),
          ),
        ),
        Full: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            ),
          ),
        ),
        Permissive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If `true`, ignore errors during the individual steps of the job.'),
          ),
        ),
        Priority: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            ),
          ),
        ),
        Simplify: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
            ),
          ),
        ),
        Synchronous: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            ),
          ),
        ),
        TargetAet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
            ),
          ),
        ),
        Timeout: v.optional(
          v.pipe(v.number(), v.description('Timeout for the C-MOVE command, in seconds')),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
            Path: v.pipe(
              v.string(),
              v.description('In asynchronous mode, path to access the job in the REST API'),
            ),
          }),
        ),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
