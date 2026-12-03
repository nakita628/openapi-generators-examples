import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateParallelDataRequestSchema,
  CreateParallelDataResponseSchema,
  DeleteParallelDataRequestSchema,
  DeleteParallelDataResponseSchema,
  DeleteTerminologyRequestSchema,
  DescribeTextTranslationJobRequestSchema,
  DescribeTextTranslationJobResponseSchema,
  DisplayLanguageCodeSchema,
  GetParallelDataRequestSchema,
  GetParallelDataResponseSchema,
  GetTerminologyRequestSchema,
  GetTerminologyResponseSchema,
  ImportTerminologyRequestSchema,
  ImportTerminologyResponseSchema,
  ListLanguagesResponseSchema,
  ListParallelDataResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListTerminologiesResponseSchema,
  ListTextTranslationJobsResponseSchema,
  StartTextTranslationJobRequestSchema,
  StartTextTranslationJobResponseSchema,
  StopTextTranslationJobRequestSchema,
  StopTextTranslationJobResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TextTranslationJobFilterSchema,
  TranslateDocumentRequestSchema,
  TranslateDocumentResponseSchema,
  TranslateTextRequestSchema,
  TranslateTextResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateParallelDataRequestSchema,
  UpdateParallelDataResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSShineFrontendService20170701CreateParallelData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData',
      description:
        'Creates a parallel data resource in Amazon Translate by importing an input file from Amazon S3. Parallel data files contain examples that show how you want segments of text to be translated. By adding parallel data, you can influence the style, tone, and word choice in your translation output.',
      successDescription: 'Success',
    })
    .input(CreateParallelDataRequestSchema)
    .output(CreateParallelDataResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701DeleteParallelData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData',
      description: 'Deletes a parallel data resource in Amazon Translate.',
      successDescription: 'Success',
    })
    .input(DeleteParallelDataRequestSchema)
    .output(DeleteParallelDataResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701DeleteTerminology: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology',
      description: 'A synchronous action that deletes a custom terminology.',
      successDescription: 'Success',
    })
    .input(DeleteTerminologyRequestSchema),
  postXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob',
      description:
        'Gets the properties associated with an asynchronous batch translation job including name, ID, status, source and target languages, input/output S3 buckets, and so on.',
      successDescription: 'Success',
    })
    .input(DescribeTextTranslationJobRequestSchema)
    .output(DescribeTextTranslationJobResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701GetParallelData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData',
      description: 'Provides information about a parallel data resource.',
      successDescription: 'Success',
    })
    .input(GetParallelDataRequestSchema)
    .output(GetParallelDataResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701GetTerminology: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology',
      description: 'Retrieves a custom terminology.',
      successDescription: 'Success',
    })
    .input(GetTerminologyRequestSchema)
    .output(GetTerminologyResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701ImportTerminology: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology',
      description:
        '<p>Creates or updates a custom terminology, depending on whether one already exists for the given terminology name. Importing a terminology with the same name as an existing one will merge the terminologies based on the chosen merge strategy. The only supported merge strategy is OVERWRITE, where the imported terminology overwrites the existing terminology of the same name.</p> <p>If you import a terminology that overwrites an existing one, the new terminology takes up to 10 minutes to fully propagate. After that, translations have access to the new terminology.</p>',
      successDescription: 'Success',
    })
    .input(ImportTerminologyRequestSchema)
    .output(ImportTerminologyResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701ListLanguages: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages',
      description:
        'Provides a list of languages (RFC-5646 codes and names) that Amazon Translate supports.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DisplayLanguageCode: z
          .intersection(
            DisplayLanguageCodeSchema,
            z
              .any()
              .meta({
                description:
                  'The language code for the language to use to display the language names in the response. The language code is <code>en</code> by default. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLanguagesResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701ListParallelData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData',
      description: 'Provides a list of your parallel data resources in Amazon Translate.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListParallelDataResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource',
      description:
        'Lists all tags associated with a given Amazon Translate resource. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/tagging.html"> Tagging your resources</a>.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701ListTerminologies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies',
      description: 'Provides a list of custom terminologies associated with your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListTerminologiesResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs',
      description: 'Gets a list of the batch translation jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            TextTranslationJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'The parameters that specify which batch translation jobs to retrieve. Filters include job name, job status, and submission time. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTextTranslationJobsResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701StartTextTranslationJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob',
      description:
        '<p>Starts an asynchronous batch translation job. Use batch translation jobs to translate large volumes of text across multiple documents at once. For batch translation, you can input documents with different source languages (specify <code>auto</code> as the source language). You can specify one or more target languages. Batch translation translates each input document into each of the target languages. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/async.html">Asynchronous batch processing</a>.</p> <p>Batch translation jobs can be described with the <a>DescribeTextTranslationJob</a> operation, listed with the <a>ListTextTranslationJobs</a> operation, and stopped with the <a>StopTextTranslationJob</a> operation.</p>',
      successDescription: 'Success',
    })
    .input(StartTextTranslationJobRequestSchema)
    .output(StartTextTranslationJobResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701StopTextTranslationJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob',
      description:
        "<p>Stops an asynchronous batch translation job that is in progress.</p> <p>If the job's state is <code>IN_PROGRESS</code>, the job will be marked for termination and put into the <code>STOP_REQUESTED</code> state. If the job completes before it can be stopped, it is put into the <code>COMPLETED</code> state. Otherwise, the job is put into the <code>STOPPED</code> state.</p> <p>Asynchronous batch translation jobs are started with the <a>StartTextTranslationJob</a> operation. You can use the <a>DescribeTextTranslationJob</a> or <a>ListTextTranslationJobs</a> operations to get a batch translation job's <code>JobId</code>.</p>",
      successDescription: 'Success',
    })
    .input(StopTextTranslationJobRequestSchema)
    .output(StopTextTranslationJobResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.TagResource',
      description:
        'Associates a specific tag with a resource. A tag is a key-value pair that adds as a metadata to a resource. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/tagging.html"> Tagging your resources</a>.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701TranslateDocument: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument',
      description:
        '<p>Translates the input document from the source language to the target language. This synchronous operation supports plain text or HTML for the input document. <code>TranslateDocument</code> supports translations from English to any supported language, and from any supported language to English. Therefore, specify either the source language code or the target language code as “en” (English). </p> <p> <code>TranslateDocument</code> does not support language auto-detection. </p> <p> If you set the <code>Formality</code> parameter, the request will fail if the target language does not support formality. For a list of target languages that support formality, see <a href="https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-formality.html">Setting formality</a>. </p>',
      successDescription: 'Success',
    })
    .input(TranslateDocumentRequestSchema)
    .output(TranslateDocumentResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701TranslateText: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText',
      description:
        'Translates input text from the source language to the target language. For a list of available languages and language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
      successDescription: 'Success',
    })
    .input(TranslateTextRequestSchema)
    .output(TranslateTextResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource',
      description:
        'Removes a specific tag associated with an Amazon Translate resource. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/tagging.html"> Tagging your resources</a>.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAWSShineFrontendService20170701UpdateParallelData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData',
      description:
        'Updates a previously created parallel data resource by importing a new input file from Amazon S3.',
      successDescription: 'Success',
    })
    .input(UpdateParallelDataRequestSchema)
    .output(UpdateParallelDataResponseSchema),
}
