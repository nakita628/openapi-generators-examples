import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPeers = os
  .route({
    method: 'GET',
    path: '/peers',
    tags: ['Networking'],
    summary: 'List Orthanc peers',
    description:
      'List all the Orthanc peers that are known to Orthanc. This corresponds either to the content of the `OrthancPeers` configuration option, or to the information stored in the database if `OrthancPeersInDatabase` is `true`.',
  })
  .input(type({ 'expand?': type('string') }))
  .output(
    type('unknown').describe(
      'JSON array containing either the identifiers of the peers, or detailed information about the peers (if `expand` argument is provided)',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeersId = os
  .route({
    method: 'GET',
    path: '/peers/{id}',
    tags: ['Networking'],
    summary: 'List operations on peer',
    description: 'List the operations that are available for an Orthanc peer.',
  })
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('List of the available operations'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPeersId = os
  .route({
    method: 'PUT',
    path: '/peers/{id}',
    tags: ['Networking'],
    summary: 'Update Orthanc peer',
    description:
      'Define a new Orthanc peer, or update an existing one. This change is permanent iff. `OrthancPeersInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
  })
  .input(
    type({
      id: type('string'),
      'CertificateFile?': type('string').describe('SSL certificate for the HTTPS connections'),
      'CertificateKeyFile?': type('string').describe(
        'Key file for the SSL certificate for the HTTPS connections',
      ),
      'CertificateKeyPassword?': type('string').describe(
        'Key password for the SSL certificate for the HTTPS connections',
      ),
      'HttpHeaders?': type({}).describe(
        'HTTP headers to be used for the connections to the remote peer',
      ),
      'Password?': type('string').describe('Password for the credentials'),
      'URL?': type('string').describe(
        'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
      ),
      'Username?': type('string').describe('Username for the credentials'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePeersId = os
  .route({
    method: 'DELETE',
    path: '/peers/{id}',
    tags: ['Networking'],
    summary: 'Delete Orthanc peer',
    description:
      'Delete one Orthanc peer. This change is permanent iff. `OrthancPeersInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeersIdConfiguration = os
  .route({
    method: 'GET',
    path: '/peers/{id}/configuration',
    tags: ['Networking'],
    summary: 'Get peer configuration',
    description: 'Get detailed information about the configuration of some Orthanc peer',
  })
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('Configuration of the peer'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPeersIdStore = os
  .route({
    method: 'POST',
    path: '/peers/{id}/store',
    tags: ['Networking'],
    summary: 'Send to Orthanc peer',
    description:
      'Send DICOM resources stored locally to some remote Orthanc peer whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#sending-one-resource',
  })
  .input(
    type({
      id: type('string'),
      'Asynchronous?': type('boolean').describe(
        'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
      ),
      'Compress?': type('boolean').describe(
        'Whether to compress the DICOM instances using gzip before the actual sending',
      ),
      'Permissive?': type('boolean').describe(
        'If `true`, ignore errors during the individual steps of the job.',
      ),
      'Priority?': type('number').describe(
        'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
      ),
      'Resources?': type('string[]').describe(
        'List of the Orthanc identifiers of all the DICOM resources to be sent',
      ),
      'Synchronous?': type('boolean').describe(
        'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
      ),
      'Transcode?': type('string').describe(
        'Transcode to the provided DICOM transfer syntax before the actual sending',
      ),
    }),
  )
  .output(
    type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPeersIdStoreStraight = os
  .route({
    method: 'POST',
    path: '/peers/{id}/store-straight',
    tags: ['Networking'],
    summary: 'Straight store to peer',
    description:
      'Synchronously send the DICOM instance in the POST body to the Orthanc peer whose identifier is provided in URL, without having to first store it locally within Orthanc. This is an alternative to command-line tools such as `curl`.',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      'ID?': type('string').describe(
        'Orthanc identifier of the DICOM instance in the remote Orthanc peer',
      ),
      'ParentPatient?': type('string').describe(
        'Orthanc identifier of the parent patient in the remote Orthanc peer',
      ),
      'ParentSeries?': type('string').describe(
        'Orthanc identifier of the parent series in the remote Orthanc peer',
      ),
      'ParentStudy?': type('string').describe(
        'Orthanc identifier of the parent study in the remote Orthanc peer',
      ),
      'Path?': type('string').describe('Path to the DICOM instance in the remote Orthanc server'),
      'Status?': type('string').describe('Status of the store operation'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeersIdSystem = os
  .route({
    method: 'GET',
    path: '/peers/{id}/system',
    tags: ['Networking'],
    summary: 'Get peer system information',
    description:
      'Get system information about some Orthanc peer. This corresponds to doing a `GET` request against the `/system` URI of the remote peer. This route can be used to test connectivity.',
  })
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('System information about the peer'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
