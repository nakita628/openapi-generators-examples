import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CallAnalyticsJobNameSchema,
  CallAnalyticsJobStatusSchema,
  CreateCallAnalyticsCategoryRequestSchema,
  CreateCallAnalyticsCategoryResponseSchema,
  CreateLanguageModelRequestSchema,
  CreateLanguageModelResponseSchema,
  CreateMedicalVocabularyRequestSchema,
  CreateMedicalVocabularyResponseSchema,
  CreateVocabularyFilterRequestSchema,
  CreateVocabularyFilterResponseSchema,
  CreateVocabularyRequestSchema,
  CreateVocabularyResponseSchema,
  DeleteCallAnalyticsCategoryRequestSchema,
  DeleteCallAnalyticsCategoryResponseSchema,
  DeleteCallAnalyticsJobRequestSchema,
  DeleteCallAnalyticsJobResponseSchema,
  DeleteLanguageModelRequestSchema,
  DeleteMedicalTranscriptionJobRequestSchema,
  DeleteMedicalVocabularyRequestSchema,
  DeleteTranscriptionJobRequestSchema,
  DeleteVocabularyFilterRequestSchema,
  DeleteVocabularyRequestSchema,
  DescribeLanguageModelRequestSchema,
  DescribeLanguageModelResponseSchema,
  GetCallAnalyticsCategoryRequestSchema,
  GetCallAnalyticsCategoryResponseSchema,
  GetCallAnalyticsJobRequestSchema,
  GetCallAnalyticsJobResponseSchema,
  GetMedicalTranscriptionJobRequestSchema,
  GetMedicalTranscriptionJobResponseSchema,
  GetMedicalVocabularyRequestSchema,
  GetMedicalVocabularyResponseSchema,
  GetTranscriptionJobRequestSchema,
  GetTranscriptionJobResponseSchema,
  GetVocabularyFilterRequestSchema,
  GetVocabularyFilterResponseSchema,
  GetVocabularyRequestSchema,
  GetVocabularyResponseSchema,
  ListCallAnalyticsCategoriesResponseSchema,
  ListCallAnalyticsJobsResponseSchema,
  ListLanguageModelsResponseSchema,
  ListMedicalTranscriptionJobsResponseSchema,
  ListMedicalVocabulariesResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListTranscriptionJobsResponseSchema,
  ListVocabulariesResponseSchema,
  ListVocabularyFiltersResponseSchema,
  ModelNameSchema,
  ModelStatusSchema,
  StartCallAnalyticsJobRequestSchema,
  StartCallAnalyticsJobResponseSchema,
  StartMedicalTranscriptionJobRequestSchema,
  StartMedicalTranscriptionJobResponseSchema,
  StartTranscriptionJobRequestSchema,
  StartTranscriptionJobResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TranscriptionJobNameSchema,
  TranscriptionJobStatusSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateCallAnalyticsCategoryRequestSchema,
  UpdateCallAnalyticsCategoryResponseSchema,
  UpdateMedicalVocabularyRequestSchema,
  UpdateMedicalVocabularyResponseSchema,
  UpdateVocabularyFilterRequestSchema,
  UpdateVocabularyFilterResponseSchema,
  UpdateVocabularyRequestSchema,
  UpdateVocabularyResponseSchema,
  VocabularyFilterNameSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from './components'

export const contract = {
  postXAmzTargetTranscribeCreateCallAnalyticsCategory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory',
      description:
        '<p>Creates a new Call Analytics category.</p> <p>All categories are automatically applied to your Call Analytics transcriptions. Note that in order to apply categories to your transcriptions, you must create them before submitting your transcription request, as categories cannot be applied retroactively.</p> <p>When creating a new category, you can use the <code>InputType</code> parameter to label the category as a <code>POST_CALL</code> or a <code>REAL_TIME</code> category. <code>POST_CALL</code> categories can only be applied to post-call transcriptions and <code>REAL_TIME</code> categories can only be applied to real-time transcriptions. If you do not include <code>InputType</code>, your category is created as a <code>POST_CALL</code> category by default.</p> <p>Call Analytics categories are composed of rules. For each category, you must create between 1 and 20 rules. Rules can include these parameters: , , , and .</p> <p>To update an existing category, see .</p> <p>To learn more about Call Analytics categories, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html">Creating categories for post-call transcriptions</a> and <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-stream.html">Creating categories for real-time transcriptions</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateCallAnalyticsCategoryRequestSchema)
    .output(CreateCallAnalyticsCategoryResponseSchema),
  postXAmzTargetTranscribeCreateLanguageModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.CreateLanguageModel',
      description:
        '<p>Creates a new custom language model.</p> <p>When creating a new custom language model, you must specify:</p> <ul> <li> <p>If you want a Wideband (audio sample rates over 16,000 Hz) or Narrowband (audio sample rates under 16,000 Hz) base model</p> </li> <li> <p>The location of your training and tuning files (this must be an Amazon S3 URI)</p> </li> <li> <p>The language of your model</p> </li> <li> <p>A unique name for your model</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(CreateLanguageModelRequestSchema)
    .output(CreateLanguageModelResponseSchema),
  postXAmzTargetTranscribeCreateMedicalVocabulary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.CreateMedicalVocabulary',
      description:
        '<p>Creates a new custom medical vocabulary.</p> <p>Before creating a new custom medical vocabulary, you must first upload a text file that contains your vocabulary table into an Amazon S3 bucket. Note that this differs from , where you can include a list of terms within your request using the <code>Phrases</code> flag; <code>CreateMedicalVocabulary</code> does not support the <code>Phrases</code> flag and only accepts vocabularies in table format.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary request fails. Refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html">Custom vocabularies</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateMedicalVocabularyRequestSchema)
    .output(CreateMedicalVocabularyResponseSchema),
  postXAmzTargetTranscribeCreateVocabulary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.CreateVocabulary',
      description:
        '<p>Creates a new custom vocabulary.</p> <p>When creating a new custom vocabulary, you can either upload a text file that contains your new entries, phrases, and terms into an Amazon S3 bucket and include the URI in your request. Or you can include a list of terms directly in your request using the <code>Phrases</code> flag.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary request fails. Refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html">Custom vocabularies</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateVocabularyRequestSchema)
    .output(CreateVocabularyResponseSchema),
  postXAmzTargetTranscribeCreateVocabularyFilter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.CreateVocabularyFilter',
      description:
        '<p>Creates a new custom vocabulary filter.</p> <p>You can use custom vocabulary filters to mask, delete, or flag specific words from your transcript. Custom vocabulary filters are commonly used to mask profanity in transcripts.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary filter request fails. Refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/vocabulary-filtering.html">Vocabulary filtering</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateVocabularyFilterRequestSchema)
    .output(CreateVocabularyFilterResponseSchema),
  postXAmzTargetTranscribeDeleteCallAnalyticsCategory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory',
      description:
        'Deletes a Call Analytics category. To use this operation, specify the name of the category you want to delete using <code>CategoryName</code>. Category names are case sensitive.',
      successDescription: 'Success',
    })
    .input(DeleteCallAnalyticsCategoryRequestSchema)
    .output(DeleteCallAnalyticsCategoryResponseSchema),
  postXAmzTargetTranscribeDeleteCallAnalyticsJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob',
      description:
        'Deletes a Call Analytics job. To use this operation, specify the name of the job you want to delete using <code>CallAnalyticsJobName</code>. Job names are case sensitive.',
      successDescription: 'Success',
    })
    .input(DeleteCallAnalyticsJobRequestSchema)
    .output(DeleteCallAnalyticsJobResponseSchema),
  postXAmzTargetTranscribeDeleteLanguageModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.DeleteLanguageModel',
      description:
        'Deletes a custom language model. To use this operation, specify the name of the language model you want to delete using <code>ModelName</code>. custom language model names are case sensitive.',
      successDescription: 'Success',
    })
    .input(DeleteLanguageModelRequestSchema),
  postXAmzTargetTranscribeDeleteMedicalTranscriptionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob',
      description:
        'Deletes a medical transcription job. To use this operation, specify the name of the job you want to delete using <code>MedicalTranscriptionJobName</code>. Job names are case sensitive.',
      successDescription: 'Success',
    })
    .input(DeleteMedicalTranscriptionJobRequestSchema),
  postXAmzTargetTranscribeDeleteMedicalVocabulary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.DeleteMedicalVocabulary',
      description:
        'Deletes a custom medical vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using <code>VocabularyName</code>. Custom vocabulary names are case sensitive.',
      successDescription: 'Success',
    })
    .input(DeleteMedicalVocabularyRequestSchema),
  postXAmzTargetTranscribeDeleteTranscriptionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.DeleteTranscriptionJob',
      description:
        'Deletes a transcription job. To use this operation, specify the name of the job you want to delete using <code>TranscriptionJobName</code>. Job names are case sensitive.',
      successDescription: 'Success',
    })
    .input(DeleteTranscriptionJobRequestSchema),
  postXAmzTargetTranscribeDeleteVocabulary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.DeleteVocabulary',
      description:
        'Deletes a custom vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using <code>VocabularyName</code>. Custom vocabulary names are case sensitive.',
      successDescription: 'Success',
    })
    .input(DeleteVocabularyRequestSchema),
  postXAmzTargetTranscribeDeleteVocabularyFilter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.DeleteVocabularyFilter',
      description:
        'Deletes a custom vocabulary filter. To use this operation, specify the name of the custom vocabulary filter you want to delete using <code>VocabularyFilterName</code>. Custom vocabulary filter names are case sensitive.',
      successDescription: 'Success',
    })
    .input(DeleteVocabularyFilterRequestSchema),
  postXAmzTargetTranscribeDescribeLanguageModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.DescribeLanguageModel',
      description:
        "<p>Provides information about the specified custom language model.</p> <p>This operation also shows if the base language model that you used to create your custom language model has been updated. If Amazon Transcribe has updated the base model, you can create a new custom language model using the updated base model.</p> <p>If you tried to create a new custom language model and the request wasn't successful, you can use <code>DescribeLanguageModel</code> to help identify the reason for this failure.</p>",
      successDescription: 'Success',
    })
    .input(DescribeLanguageModelRequestSchema)
    .output(DescribeLanguageModelResponseSchema),
  postXAmzTargetTranscribeGetCallAnalyticsCategory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.GetCallAnalyticsCategory',
      description:
        '<p>Provides information about the specified Call Analytics category.</p> <p>To get a list of your Call Analytics categories, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(GetCallAnalyticsCategoryRequestSchema)
    .output(GetCallAnalyticsCategoryResponseSchema),
  postXAmzTargetTranscribeGetCallAnalyticsJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.GetCallAnalyticsJob',
      description:
        "<p>Provides information about the specified Call Analytics job.</p> <p>To view the job's status, refer to <code>CallAnalyticsJobStatus</code>. If the status is <code>COMPLETED</code>, the job is finished. You can find your completed transcript at the URI specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p> <p>If you enabled personally identifiable information (PII) redaction, the redacted transcript appears at the location specified in <code>RedactedTranscriptFileUri</code>.</p> <p>If you chose to redact the audio in your media file, you can find your redacted media file at the location specified in <code>RedactedMediaFileUri</code>.</p> <p>To get a list of your Call Analytics jobs, use the operation.</p>",
      successDescription: 'Success',
    })
    .input(GetCallAnalyticsJobRequestSchema)
    .output(GetCallAnalyticsJobResponseSchema),
  postXAmzTargetTranscribeGetMedicalTranscriptionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob',
      description:
        '<p>Provides information about the specified medical transcription job.</p> <p>To view the status of the specified medical transcription job, check the <code>TranscriptionJobStatus</code> field. If the status is <code>COMPLETED</code>, the job is finished. You can find the results at the location specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p> <p>To get a list of your medical transcription jobs, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(GetMedicalTranscriptionJobRequestSchema)
    .output(GetMedicalTranscriptionJobResponseSchema),
  postXAmzTargetTranscribeGetMedicalVocabulary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.GetMedicalVocabulary',
      description:
        '<p>Provides information about the specified custom medical vocabulary.</p> <p>To view the status of the specified custom medical vocabulary, check the <code>VocabularyState</code> field. If the status is <code>READY</code>, your custom vocabulary is available to use. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your vocabulary failed.</p> <p>To get a list of your custom medical vocabularies, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(GetMedicalVocabularyRequestSchema)
    .output(GetMedicalVocabularyResponseSchema),
  postXAmzTargetTranscribeGetTranscriptionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.GetTranscriptionJob',
      description:
        '<p>Provides information about the specified transcription job.</p> <p>To view the status of the specified transcription job, check the <code>TranscriptionJobStatus</code> field. If the status is <code>COMPLETED</code>, the job is finished. You can find the results at the location specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p> <p>If you enabled content redaction, the redacted transcript can be found at the location specified in <code>RedactedTranscriptFileUri</code>.</p> <p>To get a list of your transcription jobs, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(GetTranscriptionJobRequestSchema)
    .output(GetTranscriptionJobResponseSchema),
  postXAmzTargetTranscribeGetVocabulary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.GetVocabulary',
      description:
        '<p>Provides information about the specified custom vocabulary.</p> <p>To view the status of the specified custom vocabulary, check the <code>VocabularyState</code> field. If the status is <code>READY</code>, your custom vocabulary is available to use. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your custom vocabulary failed.</p> <p>To get a list of your custom vocabularies, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(GetVocabularyRequestSchema)
    .output(GetVocabularyResponseSchema),
  postXAmzTargetTranscribeGetVocabularyFilter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.GetVocabularyFilter',
      description:
        '<p>Provides information about the specified custom vocabulary filter.</p> <p>To get a list of your custom vocabulary filters, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(GetVocabularyFilterRequestSchema)
    .output(GetVocabularyFilterResponseSchema),
  postXAmzTargetTranscribeListCallAnalyticsCategories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.ListCallAnalyticsCategories',
      description:
        '<p>Provides a list of Call Analytics categories, including all rules that make up each category.</p> <p>To get detailed information about a specific Call Analytics category, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListCallAnalyticsCategoriesResponseSchema),
  postXAmzTargetTranscribeListCallAnalyticsJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.ListCallAnalyticsJobs',
      description:
        '<p>Provides a list of Call Analytics jobs that match the specified criteria. If no criteria are specified, all Call Analytics jobs are returned.</p> <p>To get detailed information about a specific Call Analytics job, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Status: z
          .intersection(
            CallAnalyticsJobStatusSchema,
            z
              .any()
              .meta({
                description:
                  "Returns only Call Analytics jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all Call Analytics jobs are returned.",
              }),
          )
          .exactOptional(),
        JobNameContains: z
          .intersection(
            CallAnalyticsJobNameSchema,
            z
              .any()
              .meta({
                description:
                  'Returns only the Call Analytics jobs that contain the specified string. The search is not case sensitive.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCallAnalyticsJobsResponseSchema),
  postXAmzTargetTranscribeListLanguageModels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.ListLanguageModels',
      description:
        '<p>Provides a list of custom language models that match the specified criteria. If no criteria are specified, all custom language models are returned.</p> <p>To get detailed information about a specific custom language model, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        StatusEquals: z
          .intersection(
            ModelStatusSchema,
            z
              .any()
              .meta({
                description:
                  "Returns only custom language models with the specified status. Language models are ordered by creation date, with the newest model first. If you don't include <code>StatusEquals</code>, all custom language models are returned.",
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            ModelNameSchema,
            z
              .any()
              .meta({
                description:
                  'Returns only the custom language models that contain the specified string. The search is not case sensitive.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLanguageModelsResponseSchema),
  postXAmzTargetTranscribeListMedicalTranscriptionJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs',
      description:
        '<p>Provides a list of medical transcription jobs that match the specified criteria. If no criteria are specified, all medical transcription jobs are returned.</p> <p>To get detailed information about a specific medical transcription job, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Status: z
          .intersection(
            TranscriptionJobStatusSchema,
            z
              .any()
              .meta({
                description:
                  "Returns only medical transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all medical transcription jobs are returned.",
              }),
          )
          .exactOptional(),
        JobNameContains: z
          .intersection(
            TranscriptionJobNameSchema,
            z
              .any()
              .meta({
                description:
                  'Returns only the medical transcription jobs that contain the specified string. The search is not case sensitive.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMedicalTranscriptionJobsResponseSchema),
  postXAmzTargetTranscribeListMedicalVocabularies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.ListMedicalVocabularies',
      description:
        '<p>Provides a list of custom medical vocabularies that match the specified criteria. If no criteria are specified, all custom medical vocabularies are returned.</p> <p>To get detailed information about a specific custom medical vocabulary, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        StateEquals: z
          .intersection(
            VocabularyStateSchema,
            z
              .any()
              .meta({
                description:
                  "Returns only custom medical vocabularies with the specified state. Custom vocabularies are ordered by creation date, with the newest vocabulary first. If you don't include <code>StateEquals</code>, all custom medical vocabularies are returned.",
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            VocabularyNameSchema,
            z
              .any()
              .meta({
                description:
                  'Returns only the custom medical vocabularies that contain the specified string. The search is not case sensitive.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMedicalVocabulariesResponseSchema),
  postXAmzTargetTranscribeListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.ListTagsForResource',
      description:
        '<p>Lists all tags associated with the specified transcription job, vocabulary, model, or resource.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetTranscribeListTranscriptionJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.ListTranscriptionJobs',
      description:
        '<p>Provides a list of transcription jobs that match the specified criteria. If no criteria are specified, all transcription jobs are returned.</p> <p>To get detailed information about a specific transcription job, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Status: z
          .intersection(
            TranscriptionJobStatusSchema,
            z
              .any()
              .meta({
                description:
                  "Returns only transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all transcription jobs are returned.",
              }),
          )
          .exactOptional(),
        JobNameContains: z
          .intersection(
            TranscriptionJobNameSchema,
            z
              .any()
              .meta({
                description:
                  'Returns only the transcription jobs that contain the specified string. The search is not case sensitive.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTranscriptionJobsResponseSchema),
  postXAmzTargetTranscribeListVocabularies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.ListVocabularies',
      description:
        '<p>Provides a list of custom vocabularies that match the specified criteria. If no criteria are specified, all custom vocabularies are returned.</p> <p>To get detailed information about a specific custom vocabulary, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        StateEquals: z
          .intersection(
            VocabularyStateSchema,
            z
              .any()
              .meta({
                description:
                  "Returns only custom vocabularies with the specified state. Vocabularies are ordered by creation date, with the newest vocabulary first. If you don't include <code>StateEquals</code>, all custom medical vocabularies are returned.",
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            VocabularyNameSchema,
            z
              .any()
              .meta({
                description:
                  'Returns only the custom vocabularies that contain the specified string. The search is not case sensitive.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListVocabulariesResponseSchema),
  postXAmzTargetTranscribeListVocabularyFilters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.ListVocabularyFilters',
      description:
        '<p>Provides a list of custom vocabulary filters that match the specified criteria. If no criteria are specified, all custom vocabularies are returned.</p> <p>To get detailed information about a specific custom vocabulary filter, use the operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        NameContains: z
          .intersection(
            VocabularyFilterNameSchema,
            z
              .any()
              .meta({
                description:
                  'Returns only the custom vocabulary filters that contain the specified string. The search is not case sensitive.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListVocabularyFiltersResponseSchema),
  postXAmzTargetTranscribeStartCallAnalyticsJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.StartCallAnalyticsJob',
      description:
        '<p>Transcribes the audio from a customer service call and applies any additional Request Parameters you choose to include in your request.</p> <p>In addition to many standard transcription features, Call Analytics provides you with call characteristics, call summarization, speaker sentiment, and optional redaction of your text transcript and your audio file. You can also apply custom categories to flag specified conditions. To learn more about these features and insights, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/call-analytics.html">Analyzing call center audio with Call Analytics</a>.</p> <p>If you want to apply categories to your Call Analytics job, you must create them before submitting your job request. Categories cannot be retroactively applied to a job. To create a new category, use the operation. To learn more about Call Analytics categories, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html">Creating categories for post-call transcriptions</a> and <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-stream.html">Creating categories for real-time transcriptions</a>.</p> <p>To make a <code>StartCallAnalyticsJob</code> request, you must first upload your media file into an Amazon S3 bucket; you can then specify the Amazon S3 location of the file using the <code>Media</code> parameter.</p> <p>Note that job queuing is enabled by default for Call Analytics jobs.</p> <p>You must include the following parameters in your <code>StartCallAnalyticsJob</code> request:</p> <ul> <li> <p> <code>region</code>: The Amazon Web Services Region where you are making your request. For a list of Amazon Web Services Regions supported with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/general/latest/gr/transcribe.html">Amazon Transcribe endpoints and quotas</a>.</p> </li> <li> <p> <code>CallAnalyticsJobName</code>: A custom name that you create for your transcription job that\'s unique within your Amazon Web Services account.</p> </li> <li> <p> <code>DataAccessRoleArn</code>: The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files.</p> </li> <li> <p> <code>Media</code> (<code>MediaFileUri</code> or <code>RedactedMediaFileUri</code>): The Amazon S3 location of your media file.</p> </li> </ul> <note> <p>With Call Analytics, you can redact the audio contained in your media file by including <code>RedactedMediaFileUri</code>, instead of <code>MediaFileUri</code>, to specify the location of your input audio. If you choose to redact your audio, you can find your redacted media at the location specified in the <code>RedactedMediaFileUri</code> field of your response.</p> </note>',
      successDescription: 'Success',
    })
    .input(StartCallAnalyticsJobRequestSchema)
    .output(StartCallAnalyticsJobResponseSchema),
  postXAmzTargetTranscribeStartMedicalTranscriptionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob',
      description:
        '<p>Transcribes the audio from a medical dictation or conversation and applies any additional Request Parameters you choose to include in your request.</p> <p>In addition to many standard transcription features, Amazon Transcribe Medical provides you with a robust medical vocabulary and, optionally, content identification, which adds flags to personal health information (PHI). To learn more about these features, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/how-it-works-med.html">How Amazon Transcribe Medical works</a>.</p> <p>To make a <code>StartMedicalTranscriptionJob</code> request, you must first upload your media file into an Amazon S3 bucket; you can then specify the S3 location of the file using the <code>Media</code> parameter.</p> <p>You must include the following parameters in your <code>StartMedicalTranscriptionJob</code> request:</p> <ul> <li> <p> <code>region</code>: The Amazon Web Services Region where you are making your request. For a list of Amazon Web Services Regions supported with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/general/latest/gr/transcribe.html">Amazon Transcribe endpoints and quotas</a>.</p> </li> <li> <p> <code>MedicalTranscriptionJobName</code>: A custom name you create for your transcription job that is unique within your Amazon Web Services account.</p> </li> <li> <p> <code>Media</code> (<code>MediaFileUri</code>): The Amazon S3 location of your media file.</p> </li> <li> <p> <code>LanguageCode</code>: This must be <code>en-US</code>.</p> </li> <li> <p> <code>OutputBucketName</code>: The Amazon S3 bucket where you want your transcript stored. If you want your output stored in a sub-folder of this bucket, you must also include <code>OutputKey</code>.</p> </li> <li> <p> <code>Specialty</code>: This must be <code>PRIMARYCARE</code>.</p> </li> <li> <p> <code>Type</code>: Choose whether your audio is a conversation or a dictation.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(StartMedicalTranscriptionJobRequestSchema)
    .output(StartMedicalTranscriptionJobResponseSchema),
  postXAmzTargetTranscribeStartTranscriptionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.StartTranscriptionJob',
      description:
        '<p>Transcribes the audio from a media file and applies any additional Request Parameters you choose to include in your request.</p> <p>To make a <code>StartTranscriptionJob</code> request, you must first upload your media file into an Amazon S3 bucket; you can then specify the Amazon S3 location of the file using the <code>Media</code> parameter.</p> <p>You must include the following parameters in your <code>StartTranscriptionJob</code> request:</p> <ul> <li> <p> <code>region</code>: The Amazon Web Services Region where you are making your request. For a list of Amazon Web Services Regions supported with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/general/latest/gr/transcribe.html">Amazon Transcribe endpoints and quotas</a>.</p> </li> <li> <p> <code>TranscriptionJobName</code>: A custom name you create for your transcription job that is unique within your Amazon Web Services account.</p> </li> <li> <p> <code>Media</code> (<code>MediaFileUri</code>): The Amazon S3 location of your media file.</p> </li> <li> <p>One of <code>LanguageCode</code>, <code>IdentifyLanguage</code>, or <code>IdentifyMultipleLanguages</code>: If you know the language of your media file, specify it using the <code>LanguageCode</code> parameter; you can find all valid language codes in the <a href="https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html">Supported languages</a> table. If you don\'t know the languages spoken in your media, use either <code>IdentifyLanguage</code> or <code>IdentifyMultipleLanguages</code> and let Amazon Transcribe identify the languages for you.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(StartTranscriptionJobRequestSchema)
    .output(StartTranscriptionJobResponseSchema),
  postXAmzTargetTranscribeTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.TagResource',
      description:
        '<p>Adds one or more custom tags, each in the form of a key:value pair, to the specified resource.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetTranscribeUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.UntagResource',
      description:
        '<p>Removes the specified tags from the specified Amazon Transcribe resource.</p> <p>If you include <code>UntagResource</code> in your request, you must also include <code>ResourceArn</code> and <code>TagKeys</code>.</p>',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetTranscribeUpdateCallAnalyticsCategory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory',
      description:
        '<p>Updates the specified Call Analytics category with new rules. Note that the <code>UpdateCallAnalyticsCategory</code> operation overwrites all existing rules contained in the specified category. You cannot append additional rules onto an existing category.</p> <p>To create a new category, see .</p>',
      successDescription: 'Success',
    })
    .input(UpdateCallAnalyticsCategoryRequestSchema)
    .output(UpdateCallAnalyticsCategoryResponseSchema),
  postXAmzTargetTranscribeUpdateMedicalVocabulary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.UpdateMedicalVocabulary',
      description:
        'Updates an existing custom medical vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary.',
      successDescription: 'Success',
    })
    .input(UpdateMedicalVocabularyRequestSchema)
    .output(UpdateMedicalVocabularyResponseSchema),
  postXAmzTargetTranscribeUpdateVocabulary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.UpdateVocabulary',
      description:
        'Updates an existing custom vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary.',
      successDescription: 'Success',
    })
    .input(UpdateVocabularyRequestSchema)
    .output(UpdateVocabularyResponseSchema),
  postXAmzTargetTranscribeUpdateVocabularyFilter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Transcribe.UpdateVocabularyFilter',
      description:
        'Updates an existing custom vocabulary filter with a new list of words. The new list you provide overwrites all previous entries; you cannot append new terms onto an existing custom vocabulary filter.',
      successDescription: 'Success',
    })
    .input(UpdateVocabularyFilterRequestSchema)
    .output(UpdateVocabularyFilterResponseSchema),
}
