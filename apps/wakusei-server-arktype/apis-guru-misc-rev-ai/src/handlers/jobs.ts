import { os } from '@orpc/server'
import { type } from 'arktype'
import { JobSchema, SubmitJobMediaUrlOptionsSchema } from '../components'

export const getJobs = os
  .route({
    method: 'GET',
    path: '/jobs',
    tags: ['Jobs'],
    summary: 'Get List of Jobs',
    description:
      'Gets a list of transcription jobs submitted within the last 30 days in reverse chronological order up to the provided `limit` number of jobs per call. **Note:** Jobs older than 30 days will not be listed. Pagination is supported via passing the last job `id` from a previous call into `starting_after`.',
    successDescription: 'List of Rev.ai Transcription Jobs',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string'),
    }),
  )
  .output(type(JobSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobs = os
  .route({
    method: 'POST',
    path: '/jobs',
    tags: ['Jobs'],
    summary: 'Submit Transcription Job',
    description:
      'Starts an asynchronous job to transcribe speech-to-text for a media file. Media files can be specified in two ways, either by including a public url to the media in the transcription job `options` or by uploading a local file as part of a multipart/form request.',
    successDescription: 'Transcription Job Details',
  })
  .input(SubmitJobMediaUrlOptionsSchema)
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsId = os
  .route({
    method: 'GET',
    path: '/jobs/{id}',
    tags: ['Jobs'],
    summary: 'Get Job By Id',
    description: 'Returns information about a transcription job',
    successDescription: 'Transcription Job Details',
  })
  .input(type({ id: type('string') }))
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobsId = os
  .route({
    method: 'DELETE',
    path: '/jobs/{id}',
    tags: ['Jobs'],
    summary: 'Delete Job by Id',
    description:
      "Deletes a transcription job. All data related to the job, such as input media and transcript, will be permanently deleted. A job can only be deleted once it's completed (either with success or failure).",
    successStatus: 204,
    successDescription: 'Job was successfully deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsIdCaptions = os
  .route({
    method: 'GET',
    path: '/jobs/{id}/captions',
    tags: ['Captions'],
    summary: 'Get Captions',
    description:
      'Returns the caption output for a transcription job. We currently support SubRip (SRT) and Web Video Text Tracks (VTT) output.\nCaption output format can be specified in the `Accept` header. Returns SRT by default.\n***\nNote: For streaming jobs, transient failure of our storage during a live session may prevent the final hypothesis elements from saving properly, resulting in an incomplete caption file. This is rare, but not impossible.\n',
    successDescription:
      'Rev.ai API Captions\n***\nNote: Caption output format is required in the Accept header. The supported headers are `application/x-subrip` and `text/vtt`.\n([SRT](https://en.wikipedia.org/wiki/SubRip))\n',
  })
  .input(
    type({
      id: type('string'),
      'speaker_channel?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsIdTranscript = os
  .route({
    method: 'GET',
    path: '/jobs/{id}/transcript',
    tags: ['Transcript'],
    summary: 'Get Transcript By Id',
    description:
      'Returns the transcript for a completed transcription job. Transcript can be returned as either JSON or plaintext format. Transcript output format can be specified in the `Accept` header. Returns JSON by default.\n***\nNote: For streaming jobs, transient failure of our storage during a live session may prevent the final hypothesis elements from saving properly, resulting in an incomplete transcript. This is rare, but not impossible. To guarantee 100% completeness, we recommend capturing all final hypothesis when you receive them on the client.\n',
    successDescription:
      "Rev.ai API Transcript\n***\nNote: Transcript output format is required in the Accept header. Output can either be in Rev's JSON format or plaintext.\n",
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
