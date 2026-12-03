import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const modalitiesRouter = t.router({
  getModalities: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(
      v.pipe(
        v.any(),
        v.description(
          'JSON array containing either the identifiers of the modalities, or detailed information about the modalities (if `expand` argument is provided)',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModalitiesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.pipe(v.any(), v.description('List of the available operations')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putModalitiesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        AET: v.optional(v.pipe(v.string(), v.description('AET of the remote DICOM modality'))),
        AllowEcho: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to accept C-ECHO SCU commands issued by the remote modality'),
          ),
        ),
        AllowFind: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to accept C-FIND SCU commands issued by the remote modality'),
          ),
        ),
        AllowFindWorklist: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to accept C-FIND SCU commands for worklists issued by the remote modality',
            ),
          ),
        ),
        AllowGet: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to accept C-GET SCU commands issued by the remote modality'),
          ),
        ),
        AllowMove: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to accept C-MOVE SCU commands issued by the remote modality'),
          ),
        ),
        AllowStorageCommitment: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to accept storage commitment requests issued by the remote modality',
            ),
          ),
        ),
        AllowStore: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to accept C-STORE SCU commands issued by the remote modality'),
          ),
        ),
        AllowTranscoding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to allow transcoding for operations initiated by this modality. This option applies to Orthanc C-GET SCP and to Orthanc C-STORE SCU. It only has an effect if the global option `EnableTranscoding` is set to `true`.',
            ),
          ),
        ),
        Host: v.optional(
          v.pipe(
            v.string(),
            v.description('Host address of the remote DICOM modality (typically, an IP address)'),
          ),
        ),
        Manufacturer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
            ),
          ),
        ),
        Port: v.optional(
          v.pipe(v.number(), v.description('TCP port of the remote DICOM modality')),
        ),
        UseDicomTls: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModalitiesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getModalitiesIdConfiguration: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.pipe(
        v.any(),
        v.description('Configuration of the modality'),
        v.metadata({
          examples: [
            {
              AET: 'ORTHANCTEST',
              AllowEcho: true,
              AllowEventReport: true,
              AllowFind: true,
              AllowFindWorklist: true,
              AllowGet: true,
              AllowMove: true,
              AllowNAction: true,
              AllowStore: true,
              AllowTranscoding: true,
              Host: '127.0.1.1',
              Manufacturer: 'Generic',
              Port: 5001,
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdEcho: t.procedure
    .input(
      v.object({
        id: v.string(),
        CheckFind: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
            ),
          ),
        ),
        Timeout: v.optional(
          v.pipe(v.number(), v.description('Timeout for the C-ECHO command, in seconds')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFind: t.procedure
    .input(
      v.object({
        id: v.string(),
        body: v.pipe(
          v.any(),
          v.description('Associative array containing the query on the values of the DICOM tags'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.any(),
        v.description(
          'JSON array describing the DICOM tags of the matching patients, embedding the matching studies, then the matching series.',
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindInstance: t.procedure
    .input(
      v.object({
        id: v.string(),
        body: v.pipe(
          v.any(),
          v.description('Associative array containing the query on the values of the DICOM tags'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.any(),
        v.description('JSON array describing the DICOM tags of the matching instances'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindPatient: t.procedure
    .input(
      v.object({
        id: v.string(),
        body: v.pipe(
          v.any(),
          v.description('Associative array containing the query on the values of the DICOM tags'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.any(),
        v.description('JSON array describing the DICOM tags of the matching patients'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindSeries: t.procedure
    .input(
      v.object({
        id: v.string(),
        body: v.pipe(
          v.any(),
          v.description('Associative array containing the query on the values of the DICOM tags'),
        ),
      }),
    )
    .output(
      v.pipe(v.any(), v.description('JSON array describing the DICOM tags of the matching series')),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindStudy: t.procedure
    .input(
      v.object({
        id: v.string(),
        body: v.pipe(
          v.any(),
          v.description('Associative array containing the query on the values of the DICOM tags'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.any(),
        v.description('JSON array describing the DICOM tags of the matching studies'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindWorklist: t.procedure
    .input(
      v.object({
        id: v.string(),
        Full: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            ),
          ),
        ),
        Query: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Associative array containing the filter on the values of the DICOM tags',
            ),
          ),
        ),
        Short: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If set to `true`, report the DICOM tags in hexadecimal format'),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.any(),
        v.description('JSON array describing the DICOM tags of the matching worklists'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdMove: t.procedure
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
        Level: v.optional(
          v.pipe(
            v.string(),
            v.description('Level of the query (`Patient`, `Study`, `Series` or `Instance`)'),
          ),
        ),
        LocalAet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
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
        Resources: v.optional(
          v.pipe(
            v.array(v.object({})),
            v.description('List of queries identifying all the DICOM resources to be sent'),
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
              'Target AET that will be used by the remote DICOM modality as a target for its C-STORE SCU commands, defaults to `DicomAet` configuration option in order to do a simple query/retrieve',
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
  postModalitiesIdQuery: t.procedure
    .input(
      v.object({
        id: v.string(),
        Level: v.optional(
          v.pipe(
            v.string(),
            v.description('Level of the query (`Patient`, `Study`, `Series` or `Instance`)'),
          ),
        ),
        LocalAet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            ),
          ),
        ),
        Normalize: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to normalize the query, i.e. whether to wipe out from the query, the DICOM tags that are not applicable for the query-retrieve level of interest',
            ),
          ),
        ),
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
            v.description(
              'Timeout for the C-FIND command and subsequent C-MOVE retrievals, in seconds (new in Orthanc 1.9.1)',
            ),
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
  postModalitiesIdStorageCommitment: t.procedure
    .input(
      v.object({
        id: v.string(),
        DicomInstances: v.optional(
          v.pipe(
            v.array(v.object({})),
            v.description(
              'List of DICOM resources that are not necessarily stored within Orthanc, but that must be checked by storage commitment. This is a list of JSON objects that must contain the `SOPClassUID` and `SOPInstanceUID` fields.',
            ),
          ),
        ),
        Resources: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of the Orthanc identifiers of the DICOM resources to be checked by storage commitment',
            ),
          ),
        ),
        Timeout: v.optional(
          v.pipe(
            v.number(),
            v.description('Timeout for the storage commitment command (new in Orthanc 1.9.1)'),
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
              v.description(
                'Identifier of the storage commitment report, to be used with `/storage-commitment/{id}`',
              ),
            ),
            Path: v.pipe(
              v.object({}),
              v.description('Root path to the storage commitment report in the REST API'),
            ),
          }),
        ),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdStore: t.procedure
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
        CalledAet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Called AET that is used for this commands, defaults to `AET` configuration option. Allows you to overwrite the destination AET for a specific operation.',
            ),
          ),
        ),
        Host: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Host that is used for this commands, defaults to `Host` configuration option. Allows you to overwrite the destination host for a specific operation.',
            ),
          ),
        ),
        LocalAet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            ),
          ),
        ),
        MoveOriginatorAet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Move originator AET that is used for this commands, in order to fake a C-MOVE SCU',
            ),
          ),
        ),
        MoveOriginatorID: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Move originator ID that is used for this commands, in order to fake a C-MOVE SCU',
            ),
          ),
        ),
        Permissive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If `true`, ignore errors during the individual steps of the job.'),
          ),
        ),
        Port: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Port that is used for this commands, defaults to `Port` configuration option. Allows you to overwrite the destination port for a specific operation.',
            ),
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
        Resources: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of the Orthanc identifiers of all the DICOM resources to be sent'),
          ),
        ),
        StorageCommitment: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to chain C-STORE with DICOM storage commitment to validate the success of the transmission: https://book.orthanc-server.com/users/storage-commitment.html#chaining-c-store-with-storage-commitment',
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
        Timeout: v.optional(
          v.pipe(v.number(), v.description('Timeout for the C-STORE command, in seconds')),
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
  postModalitiesIdStoreStraight: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            SOPClassUID: v.pipe(
              v.string(),
              v.description(
                'SOP class UID of the DICOM instance, if the C-STORE SCU has succeeded',
              ),
            ),
            SOPInstanceUID: v.pipe(
              v.string(),
              v.description(
                'SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded',
              ),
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
