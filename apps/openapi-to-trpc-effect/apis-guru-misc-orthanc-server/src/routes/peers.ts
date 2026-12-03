import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const peersRouter = t.router({
  getPeers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description:
            'JSON array containing either the identifiers of the peers, or detailed information about the peers (if `expand` argument is provided)',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'List of the available operations' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPeersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          CertificateFile: Schema.optionalKey(
            Schema.String.annotate({ description: 'SSL certificate for the HTTPS connections' }),
          ),
          CertificateKeyFile: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Key file for the SSL certificate for the HTTPS connections',
            }),
          ),
          CertificateKeyPassword: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Key password for the SSL certificate for the HTTPS connections',
            }),
          ),
          HttpHeaders: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'HTTP headers to be used for the connections to the remote peer',
            }),
          ),
          Password: Schema.optionalKey(
            Schema.String.annotate({ description: 'Password for the credentials' }),
          ),
          URL: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
            }),
          ),
          Username: Schema.optionalKey(
            Schema.String.annotate({ description: 'Username for the credentials' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePeersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeersIdConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'Configuration of the peer',
          jsonSchemaExamples: [
            {
              HttpHeaders: {},
              Password: null,
              Pkcs11: false,
              Url: 'http://127.0.1.1:5000/',
              Username: 'alice',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPeersIdStore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          Asynchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            }),
          ),
          Compress: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to compress the DICOM instances using gzip before the actual sending',
            }),
          ),
          Permissive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            }),
          ),
          Priority: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            }),
          ),
          Resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of the Orthanc identifiers of all the DICOM resources to be sent',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          Transcode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Transcode to the provided DICOM transfer syntax before the actual sending',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(
            Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
          ),
          Path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'In asynchronous mode, path to access the job in the REST API',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPeersIdStoreStraight: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Orthanc identifier of the DICOM instance in the remote Orthanc peer',
            }),
          ),
          ParentPatient: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Orthanc identifier of the parent patient in the remote Orthanc peer',
            }),
          ),
          ParentSeries: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Orthanc identifier of the parent series in the remote Orthanc peer',
            }),
          ),
          ParentStudy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Orthanc identifier of the parent study in the remote Orthanc peer',
            }),
          ),
          Path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to the DICOM instance in the remote Orthanc server',
            }),
          ),
          Status: Schema.optionalKey(
            Schema.String.annotate({ description: 'Status of the store operation' }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeersIdSystem: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'System information about the peer' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
