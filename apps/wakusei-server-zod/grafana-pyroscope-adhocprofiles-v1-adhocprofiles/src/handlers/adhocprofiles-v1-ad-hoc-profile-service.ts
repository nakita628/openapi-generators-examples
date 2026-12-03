import { os } from '@orpc/server'
import {
  AdhocprofilesV1AdHocProfilesDiffRequestSchema,
  AdhocprofilesV1AdHocProfilesDiffResponseSchema,
  AdhocprofilesV1AdHocProfilesGetRequestSchema,
  AdhocprofilesV1AdHocProfilesGetResponseSchema,
  AdhocprofilesV1AdHocProfilesListRequestSchema,
  AdhocprofilesV1AdHocProfilesListResponseSchema,
  AdhocprofilesV1AdHocProfilesUploadRequestSchema,
} from '../components'

export const postAdhocprofilesV1AdHocProfileServiceDiff = os
  .route({
    method: 'POST',
    path: '/adhocprofiles.v1.AdHocProfileService/Diff',
    tags: ['adhocprofiles.v1.AdHocProfileService'],
    summary: 'Computes a diff flamegraph from two previously uploaded profiles.',
    description: 'Computes a diff flamegraph from two previously uploaded profiles.',
    successDescription: 'Success',
  })
  .input(AdhocprofilesV1AdHocProfilesDiffRequestSchema)
  .output(AdhocprofilesV1AdHocProfilesDiffResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdhocprofilesV1AdHocProfileServiceGet = os
  .route({
    method: 'POST',
    path: '/adhocprofiles.v1.AdHocProfileService/Get',
    tags: ['adhocprofiles.v1.AdHocProfileService'],
    summary:
      'Retrieves a profile from the underlying store by id and an optional sample type. The response is similar to the one  for the upload method.',
    description:
      'Retrieves a profile from the underlying store by id and an optional sample type. The response is similar to the one\n for the upload method.',
    successDescription: 'Success',
  })
  .input(AdhocprofilesV1AdHocProfilesGetRequestSchema)
  .output(AdhocprofilesV1AdHocProfilesGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdhocprofilesV1AdHocProfileServiceList = os
  .route({
    method: 'POST',
    path: '/adhocprofiles.v1.AdHocProfileService/List',
    tags: ['adhocprofiles.v1.AdHocProfileService'],
    summary: 'Retrieves a list of profiles found in the underlying store.',
    description: 'Retrieves a list of profiles found in the underlying store.',
    successDescription: 'Success',
  })
  .input(AdhocprofilesV1AdHocProfilesListRequestSchema)
  .output(AdhocprofilesV1AdHocProfilesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdhocprofilesV1AdHocProfileServiceUpload = os
  .route({
    method: 'POST',
    path: '/adhocprofiles.v1.AdHocProfileService/Upload',
    tags: ['adhocprofiles.v1.AdHocProfileService'],
    summary:
      'Upload a profile to the underlying store. The request contains a name and a base64 encoded pprof file. The response  contains a generated unique identifier, a flamegraph and a list of found sample types within the profile.',
    description:
      'Upload a profile to the underlying store. The request contains a name and a base64 encoded pprof file. The response\n contains a generated unique identifier, a flamegraph and a list of found sample types within the profile.',
    successDescription: 'Success',
  })
  .input(AdhocprofilesV1AdHocProfilesUploadRequestSchema)
  .output(AdhocprofilesV1AdHocProfilesGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
