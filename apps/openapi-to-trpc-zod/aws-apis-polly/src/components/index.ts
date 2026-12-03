import * as z from 'zod'

export const DeleteLexiconOutputSchema = z.object({}).meta({ examples: [{}] })

export type DeleteLexiconOutputSchema = z.infer<typeof DeleteLexiconOutputSchema>

export const LexiconNotFoundExceptionSchema = z.any()

export type LexiconNotFoundExceptionSchema = z.infer<typeof LexiconNotFoundExceptionSchema>

export const ServiceFailureExceptionSchema = z.any()

export type ServiceFailureExceptionSchema = z.infer<typeof ServiceFailureExceptionSchema>

export const GenderSchema = z.enum(['Female', 'Male'])

export type GenderSchema = z.infer<typeof GenderSchema>

export const VoiceIdSchema = z.enum([
  'Aditi',
  'Amy',
  'Astrid',
  'Bianca',
  'Brian',
  'Camila',
  'Carla',
  'Carmen',
  'Celine',
  'Chantal',
  'Conchita',
  'Cristiano',
  'Dora',
  'Emma',
  'Enrique',
  'Ewa',
  'Filiz',
  'Gabrielle',
  'Geraint',
  'Giorgio',
  'Gwyneth',
  'Hans',
  'Ines',
  'Ivy',
  'Jacek',
  'Jan',
  'Joanna',
  'Joey',
  'Justin',
  'Karl',
  'Kendra',
  'Kevin',
  'Kimberly',
  'Lea',
  'Liv',
  'Lotte',
  'Lucia',
  'Lupe',
  'Mads',
  'Maja',
  'Marlene',
  'Mathieu',
  'Matthew',
  'Maxim',
  'Mia',
  'Miguel',
  'Mizuki',
  'Naja',
  'Nicole',
  'Olivia',
  'Penelope',
  'Raveena',
  'Ricardo',
  'Ruben',
  'Russell',
  'Salli',
  'Seoyeon',
  'Takumi',
  'Tatyana',
  'Vicki',
  'Vitoria',
  'Zeina',
  'Zhiyu',
  'Aria',
  'Ayanda',
  'Arlet',
  'Hannah',
  'Arthur',
  'Daniel',
  'Liam',
  'Pedro',
  'Kajal',
  'Hiujin',
  'Laura',
  'Elin',
  'Ida',
  'Suvi',
  'Ola',
  'Hala',
  'Andres',
  'Sergio',
  'Remi',
  'Adriano',
  'Thiago',
  'Ruth',
  'Stephen',
  'Kazuha',
  'Tomoko',
  'Niamh',
  'Sofie',
  'Lisa',
  'Isabelle',
])

export type VoiceIdSchema = z.infer<typeof VoiceIdSchema>

export const LanguageCodeSchema = z.enum([
  'arb',
  'cmn-CN',
  'cy-GB',
  'da-DK',
  'de-DE',
  'en-AU',
  'en-GB',
  'en-GB-WLS',
  'en-IN',
  'en-US',
  'es-ES',
  'es-MX',
  'es-US',
  'fr-CA',
  'fr-FR',
  'is-IS',
  'it-IT',
  'ja-JP',
  'hi-IN',
  'ko-KR',
  'nb-NO',
  'nl-NL',
  'pl-PL',
  'pt-BR',
  'pt-PT',
  'ro-RO',
  'ru-RU',
  'sv-SE',
  'tr-TR',
  'en-NZ',
  'en-ZA',
  'ca-ES',
  'de-AT',
  'yue-CN',
  'ar-AE',
  'fi-FI',
  'en-IE',
  'nl-BE',
  'fr-BE',
])

export type LanguageCodeSchema = z.infer<typeof LanguageCodeSchema>

export const LanguageNameSchema = z.string()

export type LanguageNameSchema = z.infer<typeof LanguageNameSchema>

export const VoiceNameSchema = z.string()

export type VoiceNameSchema = z.infer<typeof VoiceNameSchema>

export const LanguageCodeListSchema = z.array(LanguageCodeSchema)

export type LanguageCodeListSchema = z.infer<typeof LanguageCodeListSchema>

export const EngineSchema = z.enum(['standard', 'neural'])

export type EngineSchema = z.infer<typeof EngineSchema>

export const EngineListSchema = z.array(EngineSchema)

export type EngineListSchema = z.infer<typeof EngineListSchema>

export const VoiceSchema = z
  .object({
    Gender: z
      .intersection(GenderSchema, z.any().meta({ description: 'Gender of the voice.' }))
      .exactOptional(),
    Id: z
      .intersection(
        VoiceIdSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Polly assigned voice ID. This is the ID that you specify when calling the <code>SynthesizeSpeech</code> operation.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z.any().meta({ description: 'Language code of the voice.' }),
      )
      .exactOptional(),
    LanguageName: z
      .intersection(
        LanguageNameSchema,
        z.any().meta({ description: 'Human readable name of the language in English.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        VoiceNameSchema,
        z
          .any()
          .meta({
            description:
              'Name of the voice (for example, Salli, Kendra, etc.). This provides a human readable voice name that you might display in your application.',
          }),
      )
      .exactOptional(),
    AdditionalLanguageCodes: z
      .intersection(
        LanguageCodeListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Additional codes for languages available for the specified voice in addition to its default language. </p> <p>For example, the default language for Aditi is Indian English (en-IN) because it was first used for that language. Since Aditi is bilingual and fluent in both Indian English and Hindi, this parameter would show the code <code>hi-IN</code>.</p>',
          }),
      )
      .exactOptional(),
    SupportedEngines: z
      .intersection(
        EngineListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which engines (<code>standard</code> or <code>neural</code>) that are supported by a given voice.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Description of the voice.' })

export type VoiceSchema = z.infer<typeof VoiceSchema>

export const VoiceListSchema = z.array(VoiceSchema)

export type VoiceListSchema = z.infer<typeof VoiceListSchema>

export const NextTokenSchema = z.string().min(0).max(4096)

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const DescribeVoicesOutputSchema = z
  .object({
    Voices: z
      .intersection(
        VoiceListSchema,
        z.any().meta({ description: 'A list of voices with their properties.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use in the next request to continue the listing of voices. <code>NextToken</code> is returned only if the response is truncated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Voices: [
          {
            Gender: 'Female',
            Id: 'Emma',
            LanguageCode: 'en-GB',
            LanguageName: 'British English',
            Name: 'Emma',
          },
          {
            Gender: 'Male',
            Id: 'Brian',
            LanguageCode: 'en-GB',
            LanguageName: 'British English',
            Name: 'Brian',
          },
          {
            Gender: 'Female',
            Id: 'Amy',
            LanguageCode: 'en-GB',
            LanguageName: 'British English',
            Name: 'Amy',
          },
        ],
      },
    ],
  })

export type DescribeVoicesOutputSchema = z.infer<typeof DescribeVoicesOutputSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenExceptionSchema = z.infer<typeof InvalidNextTokenExceptionSchema>

export const LexiconContentSchema = z.string()

export type LexiconContentSchema = z.infer<typeof LexiconContentSchema>

export const LexiconNameSchema = z.string().regex(/[0-9A-Za-z]{1,20}/)

export type LexiconNameSchema = z.infer<typeof LexiconNameSchema>

export const LexiconSchema = z
  .object({
    Content: z
      .intersection(
        LexiconContentSchema,
        z
          .any()
          .meta({
            description:
              'Lexicon content in string format. The content of a lexicon must be in PLS format.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(LexiconNameSchema, z.any().meta({ description: 'Name of the lexicon.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Provides lexicon name and lexicon content in string format. For more information, see <a href="https://www.w3.org/TR/pronunciation-lexicon/">Pronunciation Lexicon Specification (PLS) Version 1.0</a>.',
  })

export type LexiconSchema = z.infer<typeof LexiconSchema>

export const AlphabetSchema = z.string()

export type AlphabetSchema = z.infer<typeof AlphabetSchema>

export const LastModifiedSchema = z.iso.datetime({ offset: true })

export type LastModifiedSchema = z.infer<typeof LastModifiedSchema>

export const LexiconArnSchema = z.string()

export type LexiconArnSchema = z.infer<typeof LexiconArnSchema>

export const LexemesCountSchema = z.int()

export type LexemesCountSchema = z.infer<typeof LexemesCountSchema>

export const SizeSchema = z.int()

export type SizeSchema = z.infer<typeof SizeSchema>

export const LexiconAttributesSchema = z
  .object({
    Alphabet: z
      .intersection(
        AlphabetSchema,
        z
          .any()
          .meta({
            description:
              'Phonetic alphabet used in the lexicon. Valid values are <code>ipa</code> and <code>x-sampa</code>.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              'Language code that the lexicon applies to. A lexicon with a language code such as "en" would be applied to all English languages (en-GB, en-US, en-AUS, en-WLS, and so on.',
          }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        LastModifiedSchema,
        z.any().meta({ description: 'Date lexicon was last modified (a timestamp value).' }),
      )
      .exactOptional(),
    LexiconArn: z
      .intersection(
        LexiconArnSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the lexicon.' }),
      )
      .exactOptional(),
    LexemesCount: z
      .intersection(
        LexemesCountSchema,
        z.any().meta({ description: 'Number of lexemes in the lexicon.' }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        SizeSchema,
        z.any().meta({ description: 'Total size of the lexicon, in characters.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains metadata describing the lexicon such as the number of lexemes, language code, and so on. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.',
  })

export type LexiconAttributesSchema = z.infer<typeof LexiconAttributesSchema>

export const GetLexiconOutputSchema = z
  .object({
    Lexicon: z
      .intersection(
        LexiconSchema,
        z
          .any()
          .meta({
            description:
              'Lexicon object that provides name and the string content of the lexicon. ',
          }),
      )
      .exactOptional(),
    LexiconAttributes: z
      .intersection(
        LexiconAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Metadata of the lexicon, including phonetic alphabetic used, language code, lexicon ARN, number of lexemes defined in the lexicon, and size of lexicon in bytes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Lexicon: {
          Content:
            '<?xml version="1.0" encoding="UTF-8"?>\r\n<lexicon version="1.0" \r\n      xmlns="http://www.w3.org/2005/01/pronunciation-lexicon"\r\n      xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" \r\n      xsi:schemaLocation="http://www.w3.org/2005/01/pronunciation-lexicon \r\n        http://www.w3.org/TR/2007/CR-pronunciation-lexicon-20071212/pls.xsd"\r\n      alphabet="ipa" \r\n      xml:lang="en-US">\r\n  <lexeme>\r\n    <grapheme>W3C</grapheme>\r\n    <alias>World Wide Web Consortium</alias>\r\n  </lexeme>\r\n</lexicon>',
          Name: 'example',
        },
        LexiconAttributes: {
          Alphabet: 'ipa',
          LanguageCode: 'en-US',
          LastModified: 1478542980.117,
          LexemesCount: 1,
          LexiconArn: 'arn:aws:polly:us-east-1:123456789012:lexicon/example',
          Size: 503,
        },
      },
    ],
  })

export type GetLexiconOutputSchema = z.infer<typeof GetLexiconOutputSchema>

export const TaskIdSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,100}$/)

export type TaskIdSchema = z.infer<typeof TaskIdSchema>

export const TaskStatusSchema = z.enum(['scheduled', 'inProgress', 'completed', 'failed'])

export type TaskStatusSchema = z.infer<typeof TaskStatusSchema>

export const TaskStatusReasonSchema = z.string()

export type TaskStatusReasonSchema = z.infer<typeof TaskStatusReasonSchema>

export const OutputUriSchema = z.string()

export type OutputUriSchema = z.infer<typeof OutputUriSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true })

export type DateTimeSchema = z.infer<typeof DateTimeSchema>

export const RequestCharactersSchema = z.int()

export type RequestCharactersSchema = z.infer<typeof RequestCharactersSchema>

export const SnsTopicArnSchema = z
  .string()
  .regex(/^arn:aws(-(cn|iso(-b)?|us-gov))?:sns:[a-z0-9_-]{1,50}:\d{12}:[a-zA-Z0-9_-]{1,256}$/)

export type SnsTopicArnSchema = z.infer<typeof SnsTopicArnSchema>

export const LexiconNameListSchema = z.array(LexiconNameSchema).max(5)

export type LexiconNameListSchema = z.infer<typeof LexiconNameListSchema>

export const OutputFormatSchema = z.enum(['json', 'mp3', 'ogg_vorbis', 'pcm'])

export type OutputFormatSchema = z.infer<typeof OutputFormatSchema>

export const SampleRateSchema = z.string()

export type SampleRateSchema = z.infer<typeof SampleRateSchema>

export const SpeechMarkTypeSchema = z.enum(['sentence', 'ssml', 'viseme', 'word'])

export type SpeechMarkTypeSchema = z.infer<typeof SpeechMarkTypeSchema>

export const SpeechMarkTypeListSchema = z.array(SpeechMarkTypeSchema).max(4)

export type SpeechMarkTypeListSchema = z.infer<typeof SpeechMarkTypeListSchema>

export const TextTypeSchema = z.enum(['ssml', 'text'])

export type TextTypeSchema = z.infer<typeof TextTypeSchema>

export const SynthesisTaskSchema = z
  .object({
    Engine: z
      .intersection(
        EngineSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
          }),
      )
      .exactOptional(),
    TaskId: z
      .intersection(
        TaskIdSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Polly generated identifier for a speech synthesis task.',
          }),
      )
      .exactOptional(),
    TaskStatus: z
      .intersection(
        TaskStatusSchema,
        z.any().meta({ description: 'Current status of the individual speech synthesis task.' }),
      )
      .exactOptional(),
    TaskStatusReason: z
      .intersection(
        TaskStatusReasonSchema,
        z
          .any()
          .meta({
            description:
              'Reason for the current status of a specific speech synthesis task, including errors if the task has failed.',
          }),
      )
      .exactOptional(),
    OutputUri: z
      .intersection(
        OutputUriSchema,
        z.any().meta({ description: 'Pathway for the output speech file.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'Timestamp for the time the synthesis task was started.' }),
      )
      .exactOptional(),
    RequestCharacters: z
      .intersection(
        RequestCharactersSchema,
        z.any().meta({ description: 'Number of billable characters synthesized.' }),
      )
      .exactOptional(),
    SnsTopicArn: z
      .intersection(
        SnsTopicArnSchema,
        z
          .any()
          .meta({
            description:
              'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
          }),
      )
      .exactOptional(),
    LexiconNames: z
      .intersection(
        LexiconNameListSchema,
        z
          .any()
          .meta({
            description:
              'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
          }),
      )
      .exactOptional(),
    OutputFormat: z
      .intersection(
        OutputFormatSchema,
        z
          .any()
          .meta({
            description:
              'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
          }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(
        SampleRateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
          }),
      )
      .exactOptional(),
    SpeechMarkTypes: z
      .intersection(
        SpeechMarkTypeListSchema,
        z.any().meta({ description: 'The type of speech marks returned for the input text.' }),
      )
      .exactOptional(),
    TextType: z
      .intersection(
        TextTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
          }),
      )
      .exactOptional(),
    VoiceId: z
      .intersection(
        VoiceIdSchema,
        z.any().meta({ description: 'Voice ID to use for the synthesis. ' }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Optional language code for a synthesis task. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'SynthesisTask object that provides information about a speech synthesis task.',
  })

export type SynthesisTaskSchema = z.infer<typeof SynthesisTaskSchema>

export const GetSpeechSynthesisTaskOutputSchema = z.object({
  SynthesisTask: z
    .intersection(
      SynthesisTaskSchema,
      z
        .any()
        .meta({
          description:
            'SynthesisTask object that provides information from the requested task, including output format, creation time, task status, and so on.',
        }),
    )
    .exactOptional(),
})

export type GetSpeechSynthesisTaskOutputSchema = z.infer<typeof GetSpeechSynthesisTaskOutputSchema>

export const InvalidTaskIdExceptionSchema = z.any()

export type InvalidTaskIdExceptionSchema = z.infer<typeof InvalidTaskIdExceptionSchema>

export const SynthesisTaskNotFoundExceptionSchema = z.any()

export type SynthesisTaskNotFoundExceptionSchema = z.infer<
  typeof SynthesisTaskNotFoundExceptionSchema
>

export const LexiconDescriptionSchema = z
  .object({
    Name: z
      .intersection(LexiconNameSchema, z.any().meta({ description: 'Name of the lexicon.' }))
      .exactOptional(),
    Attributes: z
      .intersection(
        LexiconAttributesSchema,
        z.any().meta({ description: 'Provides lexicon metadata.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the content of the lexicon.' })

export type LexiconDescriptionSchema = z.infer<typeof LexiconDescriptionSchema>

export const LexiconDescriptionListSchema = z.array(LexiconDescriptionSchema)

export type LexiconDescriptionListSchema = z.infer<typeof LexiconDescriptionListSchema>

export const ListLexiconsOutputSchema = z
  .object({
    Lexicons: z
      .intersection(
        LexiconDescriptionListSchema,
        z.any().meta({ description: 'A list of lexicon names and attributes.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use in the next request to continue the listing of lexicons. <code>NextToken</code> is returned only if the response is truncated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Lexicons: [
          {
            Attributes: {
              Alphabet: 'ipa',
              LanguageCode: 'en-US',
              LastModified: 1478542980.117,
              LexemesCount: 1,
              LexiconArn: 'arn:aws:polly:us-east-1:123456789012:lexicon/example',
              Size: 503,
            },
            Name: 'example',
          },
        ],
      },
    ],
  })

export type ListLexiconsOutputSchema = z.infer<typeof ListLexiconsOutputSchema>

export const SynthesisTasksSchema = z.array(SynthesisTaskSchema)

export type SynthesisTasksSchema = z.infer<typeof SynthesisTasksSchema>

export const ListSpeechSynthesisTasksOutputSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An opaque pagination token returned from the previous List operation in this request. If present, this indicates where to continue the listing.',
        }),
    )
    .exactOptional(),
  SynthesisTasks: z
    .intersection(
      SynthesisTasksSchema,
      z
        .any()
        .meta({
          description:
            'List of SynthesisTask objects that provides information from the specified task in the list request, including output format, creation time, task status, and so on.',
        }),
    )
    .exactOptional(),
})

export type ListSpeechSynthesisTasksOutputSchema = z.infer<
  typeof ListSpeechSynthesisTasksOutputSchema
>

export const PutLexiconOutputSchema = z.object({}).meta({ examples: [{}] })

export type PutLexiconOutputSchema = z.infer<typeof PutLexiconOutputSchema>

export const InvalidLexiconExceptionSchema = z.any()

export type InvalidLexiconExceptionSchema = z.infer<typeof InvalidLexiconExceptionSchema>

export const UnsupportedPlsAlphabetExceptionSchema = z.any()

export type UnsupportedPlsAlphabetExceptionSchema = z.infer<
  typeof UnsupportedPlsAlphabetExceptionSchema
>

export const UnsupportedPlsLanguageExceptionSchema = z.any()

export type UnsupportedPlsLanguageExceptionSchema = z.infer<
  typeof UnsupportedPlsLanguageExceptionSchema
>

export const LexiconSizeExceededExceptionSchema = z.any()

export type LexiconSizeExceededExceptionSchema = z.infer<typeof LexiconSizeExceededExceptionSchema>

export const MaxLexemeLengthExceededExceptionSchema = z.any()

export type MaxLexemeLengthExceededExceptionSchema = z.infer<
  typeof MaxLexemeLengthExceededExceptionSchema
>

export const MaxLexiconsNumberExceededExceptionSchema = z.any()

export type MaxLexiconsNumberExceededExceptionSchema = z.infer<
  typeof MaxLexiconsNumberExceededExceptionSchema
>

export const StartSpeechSynthesisTaskOutputSchema = z.object({
  SynthesisTask: z
    .intersection(
      SynthesisTaskSchema,
      z
        .any()
        .meta({
          description:
            'SynthesisTask object that provides information and attributes about a newly submitted speech synthesis task.',
        }),
    )
    .exactOptional(),
})

export type StartSpeechSynthesisTaskOutputSchema = z.infer<
  typeof StartSpeechSynthesisTaskOutputSchema
>

export const TextLengthExceededExceptionSchema = z.any()

export type TextLengthExceededExceptionSchema = z.infer<typeof TextLengthExceededExceptionSchema>

export const InvalidS3BucketExceptionSchema = z.any()

export type InvalidS3BucketExceptionSchema = z.infer<typeof InvalidS3BucketExceptionSchema>

export const InvalidS3KeyExceptionSchema = z.any()

export type InvalidS3KeyExceptionSchema = z.infer<typeof InvalidS3KeyExceptionSchema>

export const InvalidSampleRateExceptionSchema = z.any()

export type InvalidSampleRateExceptionSchema = z.infer<typeof InvalidSampleRateExceptionSchema>

export const InvalidSnsTopicArnExceptionSchema = z.any()

export type InvalidSnsTopicArnExceptionSchema = z.infer<typeof InvalidSnsTopicArnExceptionSchema>

export const InvalidSsmlExceptionSchema = z.any()

export type InvalidSsmlExceptionSchema = z.infer<typeof InvalidSsmlExceptionSchema>

export const EngineNotSupportedExceptionSchema = z.any()

export type EngineNotSupportedExceptionSchema = z.infer<typeof EngineNotSupportedExceptionSchema>

export const MarksNotSupportedForFormatExceptionSchema = z.any()

export type MarksNotSupportedForFormatExceptionSchema = z.infer<
  typeof MarksNotSupportedForFormatExceptionSchema
>

export const SsmlMarksNotSupportedForTextTypeExceptionSchema = z.any()

export type SsmlMarksNotSupportedForTextTypeExceptionSchema = z.infer<
  typeof SsmlMarksNotSupportedForTextTypeExceptionSchema
>

export const LanguageNotSupportedExceptionSchema = z.any()

export type LanguageNotSupportedExceptionSchema = z.infer<
  typeof LanguageNotSupportedExceptionSchema
>

export const AudioStreamSchema = z.string()

export type AudioStreamSchema = z.infer<typeof AudioStreamSchema>

export const SynthesizeSpeechOutputSchema = z
  .object({
    AudioStream: z
      .intersection(
        AudioStreamSchema,
        z.any().meta({ description: ' Stream containing the synthesized speech. ' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ AudioStream: 'TEXT', ContentType: 'audio/mpeg', RequestCharacters: 37 }] })

export type SynthesizeSpeechOutputSchema = z.infer<typeof SynthesizeSpeechOutputSchema>

export const ContentTypeSchema = z.string()

export type ContentTypeSchema = z.infer<typeof ContentTypeSchema>

export const DeleteLexiconInputSchema = z.object({})

export type DeleteLexiconInputSchema = z.infer<typeof DeleteLexiconInputSchema>

export const IncludeAdditionalLanguageCodesSchema = z.boolean()

export type IncludeAdditionalLanguageCodesSchema = z.infer<
  typeof IncludeAdditionalLanguageCodesSchema
>

export const DescribeVoicesInputSchema = z.object({})

export type DescribeVoicesInputSchema = z.infer<typeof DescribeVoicesInputSchema>

export const GetLexiconInputSchema = z.object({})

export type GetLexiconInputSchema = z.infer<typeof GetLexiconInputSchema>

export const GetSpeechSynthesisTaskInputSchema = z.object({})

export type GetSpeechSynthesisTaskInputSchema = z.infer<typeof GetSpeechSynthesisTaskInputSchema>

export const ListLexiconsInputSchema = z.object({})

export type ListLexiconsInputSchema = z.infer<typeof ListLexiconsInputSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListSpeechSynthesisTasksInputSchema = z.object({})

export type ListSpeechSynthesisTasksInputSchema = z.infer<
  typeof ListSpeechSynthesisTasksInputSchema
>

export const OutputS3BucketNameSchema = z.string().regex(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)

export type OutputS3BucketNameSchema = z.infer<typeof OutputS3BucketNameSchema>

export const OutputS3KeyPrefixSchema = z
  .string()
  .regex(/^[0-9a-zA-Z\/\!\-_\.\*\'\(\):;\$@=+\,\?&]{0,800}$/)

export type OutputS3KeyPrefixSchema = z.infer<typeof OutputS3KeyPrefixSchema>

export const PutLexiconInputSchema = z.object({
  Content: z.intersection(
    LexiconContentSchema,
    z.any().meta({ description: 'Content of the PLS lexicon as string data.' }),
  ),
})

export type PutLexiconInputSchema = z.infer<typeof PutLexiconInputSchema>

export const TextSchema = z.string()

export type TextSchema = z.infer<typeof TextSchema>

export const StartSpeechSynthesisTaskInputSchema = z.object({
  Engine: z
    .intersection(
      EngineSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
        }),
    )
    .exactOptional(),
  LanguageCode: z
    .intersection(
      LanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional language code for the Speech Synthesis request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
        }),
    )
    .exactOptional(),
  LexiconNames: z
    .intersection(
      LexiconNameListSchema,
      z
        .any()
        .meta({
          description:
            'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
        }),
    )
    .exactOptional(),
  OutputFormat: z.intersection(
    OutputFormatSchema,
    z
      .any()
      .meta({
        description:
          'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
      }),
  ),
  OutputS3BucketName: z.intersection(
    OutputS3BucketNameSchema,
    z.any().meta({ description: 'Amazon S3 bucket name to which the output file will be saved.' }),
  ),
  OutputS3KeyPrefix: z
    .intersection(
      OutputS3KeyPrefixSchema,
      z.any().meta({ description: 'The Amazon S3 key prefix for the output speech file.' }),
    )
    .exactOptional(),
  SampleRate: z
    .intersection(
      SampleRateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
        }),
    )
    .exactOptional(),
  SnsTopicArn: z
    .intersection(
      SnsTopicArnSchema,
      z
        .any()
        .meta({
          description:
            'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
        }),
    )
    .exactOptional(),
  SpeechMarkTypes: z
    .intersection(
      SpeechMarkTypeListSchema,
      z.any().meta({ description: 'The type of speech marks returned for the input text.' }),
    )
    .exactOptional(),
  Text: z.intersection(
    TextSchema,
    z
      .any()
      .meta({
        description:
          'The input text to synthesize. If you specify ssml as the TextType, follow the SSML format for the input text. ',
      }),
  ),
  TextType: z
    .intersection(
      TextTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
        }),
    )
    .exactOptional(),
  VoiceId: z.intersection(
    VoiceIdSchema,
    z.any().meta({ description: 'Voice ID to use for the synthesis. ' }),
  ),
})

export type StartSpeechSynthesisTaskInputSchema = z.infer<
  typeof StartSpeechSynthesisTaskInputSchema
>

export const SynthesizeSpeechInputSchema = z.object({
  Engine: z
    .intersection(
      EngineSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. For information on Amazon Polly voices and which voices are available in standard-only, NTTS-only, and both standard and NTTS formats, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Available Voices</a>.</p> <p> <b>NTTS-only voices</b> </p> <p>When using NTTS-only voices such as Kevin (en-US), this parameter is required and must be set to <code>neural</code>. If the engine is not specified, or is set to <code>standard</code>, this will result in an error. </p> <p>Type: String</p> <p>Valid Values: <code>standard</code> | <code>neural</code> </p> <p>Required: Yes</p> <p> <b>Standard voices</b> </p> <p>For standard voices, this is not required; the engine parameter defaults to <code>standard</code>. If the engine is not specified, or is set to <code>standard</code> and an NTTS-only voice is selected, this will result in an error. </p>',
        }),
    )
    .exactOptional(),
  LanguageCode: z
    .intersection(
      LanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional language code for the Synthesize Speech request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
        }),
    )
    .exactOptional(),
  LexiconNames: z
    .intersection(
      LexiconNameListSchema,
      z
        .any()
        .meta({
          description:
            'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. For information about storing lexicons, see <a href="https://docs.aws.amazon.com/polly/latest/dg/API_PutLexicon.html">PutLexicon</a>.',
        }),
    )
    .exactOptional(),
  OutputFormat: z.intersection(
    OutputFormatSchema,
    z
      .any()
      .meta({
        description:
          '<p> The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. </p> <p>When pcm is used, the content returned is audio/pcm in a signed 16-bit, 1 channel (mono), little-endian format. </p>',
      }),
  ),
  SampleRate: z
    .intersection(
      SampleRateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
        }),
    )
    .exactOptional(),
  SpeechMarkTypes: z
    .intersection(
      SpeechMarkTypeListSchema,
      z.any().meta({ description: 'The type of speech marks returned for the input text.' }),
    )
    .exactOptional(),
  Text: z.intersection(
    TextSchema,
    z
      .any()
      .meta({
        description:
          ' Input text to synthesize. If you specify <code>ssml</code> as the <code>TextType</code>, follow the SSML format for the input text. ',
      }),
  ),
  TextType: z
    .intersection(
      TextTypeSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies whether the input text is plain text or SSML. The default value is plain text. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/ssml.html">Using SSML</a>.',
        }),
    )
    .exactOptional(),
  VoiceId: z.intersection(
    VoiceIdSchema,
    z
      .any()
      .meta({
        description:
          ' Voice ID to use for the synthesis. You can get a list of available voice IDs by calling the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation. ',
      }),
  ),
})

export type SynthesizeSpeechInputSchema = z.infer<typeof SynthesizeSpeechInputSchema>
