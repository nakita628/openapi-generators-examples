import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const peersRouter = t.router({
  getPeers: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(
      v.pipe(
        v.any(),
        v.description(
          'JSON array containing either the identifiers of the peers, or detailed information about the peers (if `expand` argument is provided)',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.pipe(v.any(), v.description('List of the available operations')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPeersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        CertificateFile: v.optional(
          v.pipe(v.string(), v.description('SSL certificate for the HTTPS connections')),
        ),
        CertificateKeyFile: v.optional(
          v.pipe(
            v.string(),
            v.description('Key file for the SSL certificate for the HTTPS connections'),
          ),
        ),
        CertificateKeyPassword: v.optional(
          v.pipe(
            v.string(),
            v.description('Key password for the SSL certificate for the HTTPS connections'),
          ),
        ),
        HttpHeaders: v.optional(
          v.pipe(
            v.object({}),
            v.description('HTTP headers to be used for the connections to the remote peer'),
          ),
        ),
        Password: v.optional(v.pipe(v.string(), v.description('Password for the credentials'))),
        URL: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
            ),
          ),
        ),
        Username: v.optional(v.pipe(v.string(), v.description('Username for the credentials'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePeersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeersIdConfiguration: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.pipe(
        v.any(),
        v.description('Configuration of the peer'),
        v.metadata({
          examples: [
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
        Compress: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to compress the DICOM instances using gzip before the actual sending',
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
            v.array(v.string()),
            v.description('List of the Orthanc identifiers of all the DICOM resources to be sent'),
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
        Transcode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Transcode to the provided DICOM transfer syntax before the actual sending',
            ),
          ),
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
  postPeersIdStoreStraight: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            ID: v.pipe(
              v.string(),
              v.description('Orthanc identifier of the DICOM instance in the remote Orthanc peer'),
            ),
            ParentPatient: v.pipe(
              v.string(),
              v.description('Orthanc identifier of the parent patient in the remote Orthanc peer'),
            ),
            ParentSeries: v.pipe(
              v.string(),
              v.description('Orthanc identifier of the parent series in the remote Orthanc peer'),
            ),
            ParentStudy: v.pipe(
              v.string(),
              v.description('Orthanc identifier of the parent study in the remote Orthanc peer'),
            ),
            Path: v.pipe(
              v.string(),
              v.description('Path to the DICOM instance in the remote Orthanc server'),
            ),
            Status: v.pipe(v.string(), v.description('Status of the store operation')),
          }),
        ),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeersIdSystem: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.pipe(v.any(), v.description('System information about the peer')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
