import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateVocabularyResponseSchema,
  DescribeVocabularyResponseSchema,
  TagValueSchema,
} from '../components'

export const postVocabularyInstanceId = os
  .route({
    method: 'POST',
    path: '/vocabulary/{InstanceId}',
    description:
      'Creates a custom vocabulary associated with your Amazon Connect instance. You can set a custom vocabulary to be your default vocabulary for a given language. Contact Lens for Amazon Connect uses the default vocabulary in post-call and real-time contact analysis sessions for that language.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ClientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. If a create request is received more than once with same client token, subsequent requests return the previous response without creating a vocabulary again.',
          ),
        ),
      ),
      VocabularyName: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9a-zA-Z._-]+/), v.minCodePoints(1), v.maxCodePoints(140)),
        v.description('A unique name of the custom vocabulary.'),
      ),
      LanguageCode: v.pipe(
        v.picklist([
          'ar-AE',
          'de-CH',
          'de-DE',
          'en-AB',
          'en-AU',
          'en-GB',
          'en-IE',
          'en-IN',
          'en-US',
          'en-WL',
          'es-ES',
          'es-US',
          'fr-CA',
          'fr-FR',
          'hi-IN',
          'it-IT',
          'ja-JP',
          'ko-KR',
          'pt-BR',
          'pt-PT',
          'zh-CN',
          'en-NZ',
          'en-ZA',
        ]),
        v.description(
          'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
        ),
      ),
      Content: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(60000)),
        v.description(
          'The content of the custom vocabulary in plain-text format with a table of values. Each row in the table represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>, <code>SoundsLike</code>, and <code>DisplayAs</code> fields. Separate the fields with TAB characters. The size limit is 50KB. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table">Create a custom vocabulary using a table</a>.',
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ),
    }),
  )
  .output(CreateVocabularyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVocabularyInstanceIdVocabularyId = os
  .route({
    method: 'GET',
    path: '/vocabulary/{InstanceId}/{VocabularyId}',
    description: 'Describes the specified vocabulary.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      VocabularyId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
    }),
  )
  .output(DescribeVocabularyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
