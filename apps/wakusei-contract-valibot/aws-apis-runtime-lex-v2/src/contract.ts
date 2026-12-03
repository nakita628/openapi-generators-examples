import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActiveContextsListSchema,
  DeleteSessionResponseSchema,
  DialogActionSchema,
  GetSessionResponseSchema,
  IntentSchema,
  MessageSchema,
  NonEmptyStringSchema,
  PutSessionResponseSchema,
  RecognizeTextResponseSchema,
  RecognizeUtteranceResponseSchema,
  RuntimeHintsSchema,
  StringMapSchema,
  StringSchema,
} from './components'

export const contract = {
  getBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionId: oc
    .route({
      method: 'GET',
      path: '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}',
      description:
        "<p>Returns session information for a specified bot, alias, and user.</p> <p>For example, you can use this operation to retrieve session information for a user that has left a long-running session in use.</p> <p>If the bot, alias, or session identifier doesn't exist, Amazon Lex V2 returns a <code>BadRequestException</code>. If the locale doesn't exist or is not enabled for the alias, you receive a <code>BadRequestException</code>.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botAliasId: v.string(),
        localeId: v.pipe(v.string(), v.minCodePoints(1)),
        sessionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
      }),
    )
    .output(GetSessionResponseSchema),
  postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionId: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}',
      description:
        'Creates a new session or modifies an existing session with an Amazon Lex V2 bot. Use this operation to enable your application to set the state of the bot.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botAliasId: v.string(),
        localeId: v.pipe(v.string(), v.minCodePoints(1)),
        sessionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
        messages: v.optional(
          v.pipe(
            v.pipe(v.array(MessageSchema), v.maxLength(10)),
            v.description(
              'A list of messages to send to the user. Messages are sent in the order that they are defined in the list.',
            ),
          ),
        ),
        sessionState: v.pipe(
          v.partial(
            v.object({
              dialogAction: v.intersect([
                DialogActionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The next step that Amazon Lex V2 should take in the conversation with a user.',
                  ),
                ),
              ]),
              intent: v.intersect([
                IntentSchema,
                v.pipe(
                  v.any(),
                  v.description('The active intent that Amazon Lex V2 is processing.'),
                ),
              ]),
              activeContexts: v.intersect([
                ActiveContextsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
                  ),
                ),
              ]),
              sessionAttributes: v.intersect([
                StringMapSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
                  ),
                ),
              ]),
              originatingRequestId: v.intersect([
                NonEmptyStringSchema,
                v.pipe(v.any(), v.description('A unique identifier for a specific request.')),
              ]),
              runtimeHints: v.intersect([
                RuntimeHintsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
                  ),
                ),
              ]),
            }),
          ),
          v.description("The state of the user's session with Amazon Lex V2."),
        ),
        requestAttributes: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              "<p>Request-specific information passed between Amazon Lex V2 and the client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
            ),
          ),
        ),
      }),
    )
    .output(PutSessionResponseSchema),
  deleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionId: oc
    .route({
      method: 'DELETE',
      path: '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}',
      description:
        "<p>Removes session information for a specified bot, alias, and user ID. </p> <p>You can use this operation to restart a conversation with a bot. When you remove a session, the entire history of the session is removed so that you can start again.</p> <p>You don't need to delete a session. Sessions have a time limit and will expire. Set the session time limit when you create the bot. The default is 5 minutes, but you can specify anything between 1 minute and 24 hours.</p> <p>If you specify a bot or alias ID that doesn't exist, you receive a <code>BadRequestException.</code> </p> <p>If the locale doesn't exist in the bot, or if the locale hasn't been enables for the alias, you receive a <code>BadRequestException</code>.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botAliasId: v.string(),
        localeId: v.pipe(v.string(), v.minCodePoints(1)),
        sessionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
      }),
    )
    .output(DeleteSessionResponseSchema),
  postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdText: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}/text',
      description:
        '<p>Sends user input to Amazon Lex V2. Client applications use this API to send requests to Amazon Lex V2 at runtime. Amazon Lex V2 then interprets the user input using the machine learning model that it build for the bot.</p> <p>In response, Amazon Lex V2 returns the next message to convey to the user and an optional response card to display.</p> <p>If the optional post-fulfillment response is specified, the messages are returned as follows. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/API_PostFulfillmentStatusSpecification.html">PostFulfillmentStatusSpecification</a>.</p> <ul> <li> <p> <b>Success message</b> - Returned if the Lambda function completes successfully and the intent state is fulfilled or ready fulfillment if the message is present.</p> </li> <li> <p> <b>Failed message</b> - The failed message is returned if the Lambda function throws an exception or if the Lambda function returns a failed intent state without a message.</p> </li> <li> <p> <b>Timeout message</b> - If you don\'t configure a timeout message and a timeout, and the Lambda function doesn\'t return within 30 seconds, the timeout message is returned. If you configure a timeout, the timeout message is returned when the period times out. </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete.html">Completion message</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botAliasId: v.string(),
        localeId: v.pipe(v.string(), v.minCodePoints(1)),
        sessionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
        text: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('The text that the user entered. Amazon Lex V2 interprets this text.'),
        ),
        sessionState: v.optional(
          v.pipe(
            v.partial(
              v.object({
                dialogAction: v.intersect([
                  DialogActionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The next step that Amazon Lex V2 should take in the conversation with a user.',
                    ),
                  ),
                ]),
                intent: v.intersect([
                  IntentSchema,
                  v.pipe(
                    v.any(),
                    v.description('The active intent that Amazon Lex V2 is processing.'),
                  ),
                ]),
                activeContexts: v.intersect([
                  ActiveContextsListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
                    ),
                  ),
                ]),
                sessionAttributes: v.intersect([
                  StringMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
                    ),
                  ),
                ]),
                originatingRequestId: v.intersect([
                  NonEmptyStringSchema,
                  v.pipe(v.any(), v.description('A unique identifier for a specific request.')),
                ]),
                runtimeHints: v.intersect([
                  RuntimeHintsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description("The state of the user's session with Amazon Lex V2."),
          ),
        ),
        requestAttributes: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              "<p>Request-specific information passed between the client application and Amazon Lex V2 </p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
            ),
          ),
        ),
      }),
    )
    .output(RecognizeTextResponseSchema),
  postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentType: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/botAliases/{botAliasId}/botLocales/{localeId}/sessions/{sessionId}/utterance#Content-Type',
      description:
        '<p>Sends user input to Amazon Lex V2. You can send text or speech. Clients use this API to send text and audio requests to Amazon Lex V2 at runtime. Amazon Lex V2 interprets the user input using the machine learning model built for the bot.</p> <p>The following request fields must be compressed with gzip and then base64 encoded before you send them to Amazon Lex V2. </p> <ul> <li> <p>requestAttributes</p> </li> <li> <p>sessionState</p> </li> </ul> <p>The following response fields are compressed using gzip and then base64 encoded by Amazon Lex V2. Before you can use these fields, you must decode and decompress them. </p> <ul> <li> <p>inputTranscript</p> </li> <li> <p>interpretations</p> </li> <li> <p>messages</p> </li> <li> <p>requestAttributes</p> </li> <li> <p>sessionState</p> </li> </ul> <p>The example contains a Java application that compresses and encodes a Java object to send to Amazon Lex V2, and a second that decodes and decompresses a response from Amazon Lex V2.</p> <p>If the optional post-fulfillment response is specified, the messages are returned as follows. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/API_PostFulfillmentStatusSpecification.html">PostFulfillmentStatusSpecification</a>.</p> <ul> <li> <p> <b>Success message</b> - Returned if the Lambda function completes successfully and the intent state is fulfilled or ready fulfillment if the message is present.</p> </li> <li> <p> <b>Failed message</b> - The failed message is returned if the Lambda function throws an exception or if the Lambda function returns a failed intent state without a message.</p> </li> <li> <p> <b>Timeout message</b> - If you don\'t configure a timeout message and a timeout, and the Lambda function doesn\'t return within 30 seconds, the timeout message is returned. If you configure a timeout, the timeout message is returned when the period times out. </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete.html">Completion message</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botAliasId: v.string(),
        localeId: v.pipe(v.string(), v.minCodePoints(1)),
        sessionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
        inputStream: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
            ),
          ),
        ),
      }),
    )
    .output(RecognizeUtteranceResponseSchema),
}
