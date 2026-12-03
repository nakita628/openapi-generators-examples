import { os } from '@orpc/server'
import { type } from 'arktype'
import { ZipDownloadRequestSchema, ZipDownloadSchema, ZipDownloadStatusSchema } from '../components'

export const postZipDownloads = os
  .route({
    method: 'POST',
    path: '/zip_downloads',
    tags: ['Zip Downloads'],
    summary: 'Create zip download',
    description:
      "Creates a request to download multiple files and folders as a single `zip`\narchive file. This API does not return the archive but instead performs all\nthe checks to ensure that the user has access to all the items, and then\nreturns a `download_url` and a `status_url` that can be used to download the\narchive.\n\nThe limit for an archive is either the Account's upload limit or\n10,000 files, whichever is met first.\n\n**Note**: Downloading a large file can be\naffected by various\nfactors such as distance, network latency,\nbandwidth, and congestion, as well as packet loss\nratio and current server load.\nFor these reasons we recommend that a maximum ZIP archive\ntotal size does not exceed 25GB.",
    successStatus: 202,
    successDescription:
      'If the `zip` archive is ready to be downloaded, the API will return a\nresponse that will include a `download_url`, a `status_url`, as well as\nany conflicts that might have occurred when creating the request.',
  })
  .input(ZipDownloadRequestSchema)
  .output(ZipDownloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getZipDownloadsZipDownloadIdContent = os
  .route({
    method: 'GET',
    path: '/zip_downloads/{zip_download_id}/content',
    tags: ['Zip Downloads'],
    summary: 'Download zip archive',
    description:
      "Returns the contents of a `zip` archive in binary format. This URL does not\nrequire any form of authentication and could be used in a user's browser to\ndownload the archive to a user's device.\n\nBy default, this URL is only valid for a few seconds from the creation of\nthe request for this archive. Once a download has started it can not be\nstopped and resumed, instead a new request for a zip archive would need to\nbe created.\n\nThe URL of this endpoint should not be considered as fixed. Instead, use\nthe [Create zip download](https://developer.box.com/reference/post-zip-downloads) API to request to create a\n`zip` archive, and then follow the `download_url` field in the response to\nthis endpoint.",
    successDescription:
      'Returns the content of the items requested for this download, formatted as\na stream of files and folders in a `zip` archive.',
  })
  .input(type({ zip_download_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getZipDownloadsZipDownloadIdStatus = os
  .route({
    method: 'GET',
    path: '/zip_downloads/{zip_download_id}/status',
    tags: ['Zip Downloads'],
    summary: 'Get zip download status',
    description:
      'Returns the download status of a `zip` archive, allowing an application to\ninspect the progress of the download as well as the number of items that\nmight have been skipped.\n\nThis endpoint can only be accessed once the download has started.\nSubsequently this endpoint is valid for 12 hours from the start of the\ndownload.\n\nThe URL of this endpoint should not be considered as fixed. Instead, use\nthe [Create zip download](https://developer.box.com/reference/post-zip-downloads) API to request to create a\n`zip` archive, and then follow the `status_url` field in the response to\nthis endpoint.',
    successDescription: 'Returns the status of the `zip` archive that is being downloaded.',
  })
  .input(type({ zip_download_id: type('string') }))
  .output(ZipDownloadStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
