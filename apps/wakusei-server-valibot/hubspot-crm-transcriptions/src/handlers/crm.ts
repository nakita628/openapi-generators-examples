import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CompletedThirdPartyCallRequestSchema,
  CompletedThirdPartyCallResponseSchema,
  TranscriptCreateRequestSchema,
  TranscriptCreateResponseSchema,
  TranscriptResponseSchema,
} from '../components'

export const postCrmExtensionsCalling202609InboundCall = os
  .route({
    method: 'POST',
    path: '/crm/extensions/calling/2026-09/inbound-call',
    tags: ['Advanced'],
    summary: 'Handle Inbound Call',
    description:
      "This endpoint processes inbound calls by accepting a request with details about the call. It requires a JSON payload containing information such as the call's external ID, final status, and phone numbers involved. This operation is useful for integrating third-party call data into HubSpot, allowing for seamless tracking and management of inbound calls.",
    successDescription: 'successful operation',
  })
  .input(CompletedThirdPartyCallRequestSchema)
  .output(CompletedThirdPartyCallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmExtensionsCalling202609Transcripts = os
  .route({
    method: 'POST',
    path: '/crm/extensions/calling/2026-09/transcripts',
    tags: ['Advanced'],
    summary: 'Create Transcript',
    description:
      'Create a new transcript for a call in your HubSpot account. This endpoint allows you to submit the details of a call transcript, including engagement ID and utterances, to be stored and managed within HubSpot. This is useful for integrating call transcription data into your CRM workflows.',
    successDescription: 'successful operation',
  })
  .input(TranscriptCreateRequestSchema)
  .output(TranscriptCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmExtensionsCalling202609TranscriptsTranscriptId = os
  .route({
    method: 'GET',
    path: '/crm/extensions/calling/2026-09/transcripts/{transcriptId}',
    tags: ['Basic'],
    summary: 'Retrieve transcript',
    description:
      'Retrieve a specific call transcript by its unique identifier. This endpoint allows you to access the details of a transcript, including its creation and update timestamps, engagement ID, source, and the transcript utterances. It is useful for reviewing and analyzing call interactions stored in your HubSpot account.',
    successDescription: 'successful operation',
  })
  .input(v.object({ transcriptId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(TranscriptResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmExtensionsCalling202609TranscriptsTranscriptId = os
  .route({
    method: 'DELETE',
    path: '/crm/extensions/calling/2026-09/transcripts/{transcriptId}',
    tags: ['Basic'],
    summary: 'Delete transcript',
    description:
      'Delete a specific call transcript from your HubSpot account using its unique identifier. This operation is useful for managing and cleaning up transcript data that is no longer needed.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ transcriptId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
