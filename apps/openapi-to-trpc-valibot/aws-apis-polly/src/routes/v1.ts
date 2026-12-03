import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1LexiconsLexiconName: t.procedure
    .input(v.object({ LexiconName: v.pipe(v.string(), v.regex(/[0-9A-Za-z]{1,20}/)) }))
    .output(GetLexiconOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LexiconsLexiconName: t.procedure
    .input(
      v.object({
        LexiconName: v.pipe(v.string(), v.regex(/[0-9A-Za-z]{1,20}/)),
        Content: v.pipe(v.string(), v.description('Content of the PLS lexicon as string data.')),
      }),
    )
    .output(PutLexiconOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LexiconsLexiconName: t.procedure
    .input(v.object({ LexiconName: v.pipe(v.string(), v.regex(/[0-9A-Za-z]{1,20}/)) }))
    .output(DeleteLexiconOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Voices: t.procedure
    .input(
      v.partial(
        v.object({
          Engine: v.picklist(['standard', 'neural']),
          LanguageCode: v.picklist([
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
          IncludeAdditionalLanguageCodes: v.boolean(),
          NextToken: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
        }),
      ),
    )
    .output(DescribeVoicesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SynthesisTasksTaskId: t.procedure
    .input(v.object({ TaskId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,100}$/)) }))
    .output(GetSpeechSynthesisTaskOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Lexicons: t.procedure
    .input(
      v.partial(
        v.object({ NextToken: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)) }),
      ),
    )
    .output(ListLexiconsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SynthesisTasks: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          NextToken: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
          Status: v.picklist(['scheduled', 'inProgress', 'completed', 'failed']),
        }),
      ),
    )
    .output(ListSpeechSynthesisTasksOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SynthesisTasks: t.procedure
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
    .output(StartSpeechSynthesisTaskOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Speech: t.procedure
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
    .output(SynthesizeSpeechOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
