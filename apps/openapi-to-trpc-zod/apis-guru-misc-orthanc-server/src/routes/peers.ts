import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const peersRouter = t.router({
  getPeers: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z
        .any()
        .meta({
          description:
            'JSON array containing either the identifiers of the peers, or detailed information about the peers (if `expand` argument is provided)',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.any().meta({ description: 'List of the available operations' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPeersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        CertificateFile: z
          .string()
          .meta({ description: 'SSL certificate for the HTTPS connections' })
          .exactOptional(),
        CertificateKeyFile: z
          .string()
          .meta({ description: 'Key file for the SSL certificate for the HTTPS connections' })
          .exactOptional(),
        CertificateKeyPassword: z
          .string()
          .meta({ description: 'Key password for the SSL certificate for the HTTPS connections' })
          .exactOptional(),
        HttpHeaders: z
          .object({})
          .meta({ description: 'HTTP headers to be used for the connections to the remote peer' })
          .exactOptional(),
        Password: z.string().meta({ description: 'Password for the credentials' }).exactOptional(),
        URL: z
          .string()
          .meta({
            description:
              'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
          })
          .exactOptional(),
        Username: z.string().meta({ description: 'Username for the credentials' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePeersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeersIdConfiguration: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z
        .any()
        .meta({
          description: 'Configuration of the peer',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPeersIdStore: t.procedure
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
        Compress: z
          .boolean()
          .meta({
            description:
              'Whether to compress the DICOM instances using gzip before the actual sending',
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
        Resources: z
          .array(z.string())
          .meta({
            description: 'List of the Orthanc identifiers of all the DICOM resources to be sent',
          })
          .exactOptional(),
        Synchronous: z
          .boolean()
          .meta({
            description:
              'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
          })
          .exactOptional(),
        Transcode: z
          .string()
          .meta({
            description:
              'Transcode to the provided DICOM transfer syntax before the actual sending',
          })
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
  postPeersIdStoreStraight: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z
        .object({
          ID: z
            .string()
            .meta({
              description: 'Orthanc identifier of the DICOM instance in the remote Orthanc peer',
            })
            .exactOptional(),
          ParentPatient: z
            .string()
            .meta({
              description: 'Orthanc identifier of the parent patient in the remote Orthanc peer',
            })
            .exactOptional(),
          ParentSeries: z
            .string()
            .meta({
              description: 'Orthanc identifier of the parent series in the remote Orthanc peer',
            })
            .exactOptional(),
          ParentStudy: z
            .string()
            .meta({
              description: 'Orthanc identifier of the parent study in the remote Orthanc peer',
            })
            .exactOptional(),
          Path: z
            .string()
            .meta({ description: 'Path to the DICOM instance in the remote Orthanc server' })
            .exactOptional(),
          Status: z.string().meta({ description: 'Status of the store operation' }).exactOptional(),
        })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeersIdSystem: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.any().meta({ description: 'System information about the peer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
