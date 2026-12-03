import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  DeleteLexiconOutputSchema,
  DescribeVoicesOutputSchema,
  GetLexiconOutputSchema,
  GetSpeechSynthesisTaskOutputSchema,
  LexiconNameSchema,
  ListLexiconsOutputSchema,
  ListSpeechSynthesisTasksOutputSchema,
  PutLexiconOutputSchema,
  SpeechMarkTypeSchema,
  StartSpeechSynthesisTaskOutputSchema,
  SynthesizeSpeechOutputSchema,
} from './components'

export const contract = {
  getV1LexiconsLexiconName: oc
    .route({
      method: 'GET',
      path: '/v1/lexicons/{LexiconName}',
      description:
        'Returns the content of the specified pronunciation lexicon stored in an Amazon Web Services Region. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.',
      successDescription: 'Success',
    })
    .input(v.object({ LexiconName: v.pipe(v.string(), v.regex(/[0-9A-Za-z]{1,20}/)) }))
    .output(GetLexiconOutputSchema),
  putV1LexiconsLexiconName: oc
    .route({
      method: 'PUT',
      path: '/v1/lexicons/{LexiconName}',
      description:
        '<p>Stores a pronunciation lexicon in an Amazon Web Services Region. If a lexicon with the same name already exists in the region, it is overwritten by the new lexicon. Lexicon operations have eventual consistency, therefore, it might take some time before the lexicon is available to the SynthesizeSpeech operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LexiconName: v.pipe(v.string(), v.regex(/[0-9A-Za-z]{1,20}/)),
        Content: v.pipe(v.string(), v.description('Content of the PLS lexicon as string data.')),
      }),
    )
    .output(PutLexiconOutputSchema),
  deleteV1LexiconsLexiconName: oc
    .route({
      method: 'DELETE',
      path: '/v1/lexicons/{LexiconName}',
      description:
        '<p>Deletes the specified pronunciation lexicon stored in an Amazon Web Services Region. A lexicon which has been deleted is not available for speech synthesis, nor is it possible to retrieve it using either the <code>GetLexicon</code> or <code>ListLexicon</code> APIs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ LexiconName: v.pipe(v.string(), v.regex(/[0-9A-Za-z]{1,20}/)) }))
    .output(DeleteLexiconOutputSchema),
  getV1Voices: oc
    .route({
      method: 'GET',
      path: '/v1/voices',
      description:
        '<p>Returns the list of voices that are available for use when requesting speech synthesis. Each voice speaks a specified language, is either male or female, and is identified by an ID, which is the ASCII version of the voice name. </p> <p>When synthesizing speech ( <code>SynthesizeSpeech</code> ), you provide the voice ID for the voice you want from the list of voices returned by <code>DescribeVoices</code>.</p> <p>For example, you want your news reader application to read news in a specific language, but giving a user the option to choose the voice. Using the <code>DescribeVoices</code> operation you can provide the user with a list of available voices to select from.</p> <p> You can optionally specify a language code to filter the available voices. For example, if you specify <code>en-US</code>, the operation returns a list of all available US English voices. </p> <p>This operation requires permissions to perform the <code>polly:DescribeVoices</code> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Engine: v.optional(v.picklist(['standard', 'neural'])),
        LanguageCode: v.optional(
          v.picklist([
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
          ]),
        ),
        IncludeAdditionalLanguageCodes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096))),
      }),
    )
    .output(DescribeVoicesOutputSchema),
  getV1SynthesisTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/v1/synthesisTasks/{TaskId}',
      description:
        'Retrieves a specific SpeechSynthesisTask object based on its TaskID. This object contains information about the given speech synthesis task, including the status of the task, and a link to the S3 bucket containing the output of the task.',
      successDescription: 'Success',
    })
    .input(v.object({ TaskId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,100}$/)) }))
    .output(GetSpeechSynthesisTaskOutputSchema),
  getV1Lexicons: oc
    .route({
      method: 'GET',
      path: '/v1/lexicons',
      description:
        'Returns a list of pronunciation lexicons stored in an Amazon Web Services Region. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096))),
      }),
    )
    .output(ListLexiconsOutputSchema),
  getV1SynthesisTasks: oc
    .route({
      method: 'GET',
      path: '/v1/synthesisTasks',
      description:
        'Returns a list of SpeechSynthesisTask objects ordered by their creation date. This operation can filter the tasks by their status, for example, allowing users to list only tasks that are completed.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096))),
        Status: v.optional(v.picklist(['scheduled', 'inProgress', 'completed', 'failed'])),
      }),
    )
    .output(ListSpeechSynthesisTasksOutputSchema),
  postV1SynthesisTasks: oc
    .route({
      method: 'POST',
      path: '/v1/synthesisTasks',
      description:
        'Allows the creation of an asynchronous synthesis task, by starting a new <code>SpeechSynthesisTask</code>. This operation requires all the standard information needed for speech synthesis, plus the name of an Amazon S3 bucket for the service to store the output of the synthesis task and two optional parameters (<code>OutputS3KeyPrefix</code> and <code>SnsTopicArn</code>). Once the synthesis task is created, this operation will return a <code>SpeechSynthesisTask</code> object, which will include an identifier of this task as well as the current status. The <code>SpeechSynthesisTask</code> object is available for 72 hours after starting the asynchronous synthesis task.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Engine: v.optional(
          v.pipe(
            v.picklist(['standard', 'neural']),
            v.description(
              'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
            ),
          ),
        ),
        LanguageCode: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              '<p>Optional language code for the Speech Synthesis request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
            ),
          ),
        ),
        LexiconNames: v.optional(
          v.pipe(
            v.pipe(v.array(LexiconNameSchema), v.maxLength(5)),
            v.description(
              'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
            ),
          ),
        ),
        OutputFormat: v.pipe(
          v.picklist(['json', 'mp3', 'ogg_vorbis', 'pcm']),
          v.description(
            'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
          ),
        ),
        OutputS3BucketName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)),
          v.description('Amazon S3 bucket name to which the output file will be saved.'),
        ),
        OutputS3KeyPrefix: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-zA-Z\/\!\-_\.\*\'\(\):;\$@=+\,\?&]{0,800}$/)),
            v.description('The Amazon S3 key prefix for the output speech file.'),
          ),
        ),
        SampleRate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
            ),
          ),
        ),
        SnsTopicArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^arn:aws(-(cn|iso(-b)?|us-gov))?:sns:[a-z0-9_-]{1,50}:\d{12}:[a-zA-Z0-9_-]{1,256}$/,
              ),
            ),
            v.description(
              'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
            ),
          ),
        ),
        SpeechMarkTypes: v.optional(
          v.pipe(
            v.pipe(v.array(SpeechMarkTypeSchema), v.maxLength(4)),
            v.description('The type of speech marks returned for the input text.'),
          ),
        ),
        Text: v.pipe(
          v.string(),
          v.description(
            'The input text to synthesize. If you specify ssml as the TextType, follow the SSML format for the input text. ',
          ),
        ),
        TextType: v.optional(
          v.pipe(
            v.picklist(['ssml', 'text']),
            v.description(
              'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
            ),
          ),
        ),
        VoiceId: v.pipe(
          v.picklist([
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
          ]),
          v.description('Voice ID to use for the synthesis. '),
        ),
      }),
    )
    .output(StartSpeechSynthesisTaskOutputSchema),
  postV1Speech: oc
    .route({
      method: 'POST',
      path: '/v1/speech',
      description:
        'Synthesizes UTF-8 input, plain text or SSML, to a stream of bytes. SSML input must be valid, well-formed SSML. Some alphabets might not be available with all the voices (for example, Cyrillic might not be read at all by English voices) unless phoneme mapping is used. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/how-text-to-speech-works.html">How it Works</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Engine: v.optional(
          v.pipe(
            v.picklist(['standard', 'neural']),
            v.description(
              '<p>Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. For information on Amazon Polly voices and which voices are available in standard-only, NTTS-only, and both standard and NTTS formats, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Available Voices</a>.</p> <p> <b>NTTS-only voices</b> </p> <p>When using NTTS-only voices such as Kevin (en-US), this parameter is required and must be set to <code>neural</code>. If the engine is not specified, or is set to <code>standard</code>, this will result in an error. </p> <p>Type: String</p> <p>Valid Values: <code>standard</code> | <code>neural</code> </p> <p>Required: Yes</p> <p> <b>Standard voices</b> </p> <p>For standard voices, this is not required; the engine parameter defaults to <code>standard</code>. If the engine is not specified, or is set to <code>standard</code> and an NTTS-only voice is selected, this will result in an error. </p>',
            ),
          ),
        ),
        LanguageCode: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              '<p>Optional language code for the Synthesize Speech request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
            ),
          ),
        ),
        LexiconNames: v.optional(
          v.pipe(
            v.pipe(v.array(LexiconNameSchema), v.maxLength(5)),
            v.description(
              'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. For information about storing lexicons, see <a href="https://docs.aws.amazon.com/polly/latest/dg/API_PutLexicon.html">PutLexicon</a>.',
            ),
          ),
        ),
        OutputFormat: v.pipe(
          v.picklist(['json', 'mp3', 'ogg_vorbis', 'pcm']),
          v.description(
            '<p> The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. </p> <p>When pcm is used, the content returned is audio/pcm in a signed 16-bit, 1 channel (mono), little-endian format. </p>',
          ),
        ),
        SampleRate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
            ),
          ),
        ),
        SpeechMarkTypes: v.optional(
          v.pipe(
            v.pipe(v.array(SpeechMarkTypeSchema), v.maxLength(4)),
            v.description('The type of speech marks returned for the input text.'),
          ),
        ),
        Text: v.pipe(
          v.string(),
          v.description(
            ' Input text to synthesize. If you specify <code>ssml</code> as the <code>TextType</code>, follow the SSML format for the input text. ',
          ),
        ),
        TextType: v.optional(
          v.pipe(
            v.picklist(['ssml', 'text']),
            v.description(
              ' Specifies whether the input text is plain text or SSML. The default value is plain text. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/ssml.html">Using SSML</a>.',
            ),
          ),
        ),
        VoiceId: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            ' Voice ID to use for the synthesis. You can get a list of available voice IDs by calling the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation. ',
          ),
        ),
      }),
    )
    .output(SynthesizeSpeechOutputSchema),
}
