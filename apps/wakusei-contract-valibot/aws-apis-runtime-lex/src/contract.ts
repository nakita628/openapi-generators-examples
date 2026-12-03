import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActiveContextSchema,
  DeleteSessionResponseSchema,
  DialogActionTypeSchema,
  FulfillmentStateSchema,
  GetSessionResponseSchema,
  IntentNameSchema,
  IntentSummarySchema,
  MessageFormatTypeSchema,
  PostContentResponseSchema,
  PostTextResponseSchema,
  PutSessionResponseSchema,
  StringMapSchema,
  StringSchema,
  TextSchema,
} from './components'

export const contract = {
  postBotBotNameAliasBotAliasUserUserIdSession: oc
    .route({
      method: 'POST',
      path: '/bot/{botName}/alias/{botAlias}/user/{userId}/session',
      description:
        '<p>Creates a new session or modifies an existing session with an Amazon Lex bot. Use this operation to enable your application to set the state of the bot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/how-session-api.html">Managing Sessions</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        botName: v.string(),
        botAlias: v.string(),
        userId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
        sessionAttributes: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
            ),
          ),
        ),
        dialogAction: v.optional(
          v.pipe(
            v.partial(
              v.object({
                type: v.intersect([
                  DialogActionTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Close</code> - Indicates that the there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>Delegate</code> - The next action is determined by Amazon Lex.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to determine the intent that the user wants to fulfill.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
                    ),
                  ),
                ]),
                intentName: v.intersect([
                  IntentNameSchema,
                  v.pipe(v.any(), v.description('The name of the intent.')),
                ]),
                slots: v.intersect([
                  StringMapSchema,
                  v.pipe(
                    v.any(),
                    v.description('Map of the slots that have been gathered and their values. '),
                  ),
                ]),
                slotToElicit: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the slot that should be elicited from the user.'),
                  ),
                ]),
                fulfillmentState: v.intersect([
                  FulfillmentStateSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The fulfillment state of the intent. The possible values are:</p> <ul> <li> <p> <code>Failed</code> - The Lambda function associated with the intent failed to fulfill the intent.</p> </li> <li> <p> <code>Fulfilled</code> - The intent has fulfilled by the Lambda function associated with the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - All of the information necessary for the intent is present and the intent ready to be fulfilled by the client application.</p> </li> </ul>',
                    ),
                  ),
                ]),
                message: v.intersect([
                  TextSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The message that should be shown to the user. If you don't specify a message, Amazon Lex will use the message configured for the intent.",
                    ),
                  ),
                ]),
                messageFormat: v.intersect([
                  MessageFormatTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<ul> <li> <p> <code>PlainText</code> - The message contains plain UTF-8 text.</p> </li> <li> <p> <code>CustomPayload</code> - The message is a custom format for the client.</p> </li> <li> <p> <code>SSML</code> - The message contains text formatted for voice output.</p> </li> <li> <p> <code>Composite</code> - The message contains an escaped JSON object containing one or more messages. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/howitworks-manage-prompts.html">Message Groups</a>. </p> </li> </ul>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Describes the next action that the bot should take in its interaction with the user and provides information about the context in which the action takes place. Use the <code>DialogAction</code> data type to set the interaction to a specific state, or to return the interaction to a previous state.',
            ),
          ),
        ),
        recentIntentSummaryView: v.optional(
          v.pipe(
            v.pipe(v.array(IntentSummarySchema), v.minLength(0), v.maxLength(3)),
            v.description(
              '<p>A summary of the recent intents for the bot. You can use the intent summary view to set a checkpoint label on an intent and modify attributes of intents. You can also use it to remove or add intent summary objects to the list.</p> <p>An intent that you modify or add to the list must make sense for the bot. For example, the intent name must be valid for the bot. You must provide valid values for:</p> <ul> <li> <p> <code>intentName</code> </p> </li> <li> <p>slot names</p> </li> <li> <p> <code>slotToElict</code> </p> </li> </ul> <p>If you send the <code>recentIntentSummaryView</code> parameter in a <code>PutSession</code> request, the contents of the new summary view replaces the old summary view. For example, if a <code>GetSession</code> request returns three intents in the summary view and you call <code>PutSession</code> with one intent in the summary view, the next call to <code>GetSession</code> will only return one intent.</p>',
            ),
          ),
        ),
        activeContexts: v.optional(
          v.pipe(
            v.pipe(v.array(ActiveContextSchema), v.minLength(0), v.maxLength(20)),
            v.description(
              "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
            ),
          ),
        ),
      }),
    )
    .output(PutSessionResponseSchema),
  deleteBotBotNameAliasBotAliasUserUserIdSession: oc
    .route({
      method: 'DELETE',
      path: '/bot/{botName}/alias/{botAlias}/user/{userId}/session',
      description: 'Removes session information for a specified bot, alias, and user ID. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        botName: v.string(),
        botAlias: v.string(),
        userId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
      }),
    )
    .output(DeleteSessionResponseSchema),
  getBotBotNameAliasBotAliasUserUserIdSession: oc
    .route({
      method: 'GET',
      path: '/bot/{botName}/alias/{botAlias}/user/{userId}/session/',
      description: 'Returns session information for a specified bot, alias, and user ID.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        botName: v.string(),
        botAlias: v.string(),
        userId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
        checkpointLabelFilter: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
      }),
    )
    .output(GetSessionResponseSchema),
  postBotBotNameAliasBotAliasUserUserIdContentContentType: oc
    .route({
      method: 'POST',
      path: '/bot/{botName}/alias/{botAlias}/user/{userId}/content#Content-Type',
      description:
        '<p> Sends user input (text or speech) to Amazon Lex. Clients use this API to send text and audio requests to Amazon Lex at runtime. Amazon Lex interprets the user input using the machine learning model that it built for the bot. </p> <p>The <code>PostContent</code> operation supports audio input at 8kHz and 16kHz. You can use 8kHz audio to achieve higher speech recognition accuracy in telephone audio applications. </p> <p> In response, Amazon Lex returns the next message to convey to the user. Consider the following example messages: </p> <ul> <li> <p> For a user input "I would like a pizza," Amazon Lex might return a response with a message eliciting slot data (for example, <code>PizzaSize</code>): "What size pizza would you like?". </p> </li> <li> <p> After the user provides all of the pizza order information, Amazon Lex might return a response with a message to get user confirmation: "Order the pizza?". </p> </li> <li> <p> After the user replies "Yes" to the confirmation prompt, Amazon Lex might return a conclusion statement: "Thank you, your cheese pizza has been ordered.". </p> </li> </ul> <p> Not all Amazon Lex messages require a response from the user. For example, conclusion statements do not require a response. Some messages require only a yes or no response. In addition to the <code>message</code>, Amazon Lex provides additional context about the message in the response that you can use to enhance client behavior, such as displaying the appropriate client user interface. Consider the following examples: </p> <ul> <li> <p> If the message is to elicit slot data, Amazon Lex returns the following context information: </p> <ul> <li> <p> <code>x-amz-lex-dialog-state</code> header set to <code>ElicitSlot</code> </p> </li> <li> <p> <code>x-amz-lex-intent-name</code> header set to the intent name in the current context </p> </li> <li> <p> <code>x-amz-lex-slot-to-elicit</code> header set to the slot name for which the <code>message</code> is eliciting information </p> </li> <li> <p> <code>x-amz-lex-slots</code> header set to a map of slots configured for the intent with their current values </p> </li> </ul> </li> <li> <p> If the message is a confirmation prompt, the <code>x-amz-lex-dialog-state</code> header is set to <code>Confirmation</code> and the <code>x-amz-lex-slot-to-elicit</code> header is omitted. </p> </li> <li> <p> If the message is a clarification prompt configured for the intent, indicating that the user intent is not understood, the <code>x-amz-dialog-state</code> header is set to <code>ElicitIntent</code> and the <code>x-amz-slot-to-elicit</code> header is omitted. </p> </li> </ul> <p> In addition, Amazon Lex also returns your application-specific <code>sessionAttributes</code>. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html">Managing Conversation Context</a>. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        botName: v.string(),
        botAlias: v.string(),
        userId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
        inputStream: v.pipe(
          v.string(),
          v.description(
            '<p> User input in PCM or Opus audio format or text format as described in the <code>Content-Type</code> HTTP header. </p> <p>You can stream audio data to Amazon Lex or you can create a local buffer that captures all of the audio data before sending. In general, you get better performance if you stream audio data rather than buffering the data locally.</p>',
          ),
        ),
      }),
    )
    .output(PostContentResponseSchema),
  postBotBotNameAliasBotAliasUserUserIdText: oc
    .route({
      method: 'POST',
      path: '/bot/{botName}/alias/{botAlias}/user/{userId}/text',
      description:
        '<p>Sends user input to Amazon Lex. Client applications can use this API to send requests to Amazon Lex at runtime. Amazon Lex then interprets the user input using the machine learning model it built for the bot. </p> <p> In response, Amazon Lex returns the next <code>message</code> to convey to the user an optional <code>responseCard</code> to display. Consider the following example messages: </p> <ul> <li> <p> For a user input "I would like a pizza", Amazon Lex might return a response with a message eliciting slot data (for example, PizzaSize): "What size pizza would you like?" </p> </li> <li> <p> After the user provides all of the pizza order information, Amazon Lex might return a response with a message to obtain user confirmation "Proceed with the pizza order?". </p> </li> <li> <p> After the user replies to a confirmation prompt with a "yes", Amazon Lex might return a conclusion statement: "Thank you, your cheese pizza has been ordered.". </p> </li> </ul> <p> Not all Amazon Lex messages require a user response. For example, a conclusion statement does not require a response. Some messages require only a "yes" or "no" user response. In addition to the <code>message</code>, Amazon Lex provides additional context about the message in the response that you might use to enhance client behavior, for example, to display the appropriate client user interface. These are the <code>slotToElicit</code>, <code>dialogState</code>, <code>intentName</code>, and <code>slots</code> fields in the response. Consider the following examples: </p> <ul> <li> <p>If the message is to elicit slot data, Amazon Lex returns the following context information:</p> <ul> <li> <p> <code>dialogState</code> set to ElicitSlot </p> </li> <li> <p> <code>intentName</code> set to the intent name in the current context </p> </li> <li> <p> <code>slotToElicit</code> set to the slot name for which the <code>message</code> is eliciting information </p> </li> <li> <p> <code>slots</code> set to a map of slots, configured for the intent, with currently known values </p> </li> </ul> </li> <li> <p> If the message is a confirmation prompt, the <code>dialogState</code> is set to ConfirmIntent and <code>SlotToElicit</code> is set to null. </p> </li> <li> <p>If the message is a clarification prompt (configured for the intent) that indicates that user intent is not understood, the <code>dialogState</code> is set to ElicitIntent and <code>slotToElicit</code> is set to null. </p> </li> </ul> <p> In addition, Amazon Lex also returns your application-specific <code>sessionAttributes</code>. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html">Managing Conversation Context</a>. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        botName: v.string(),
        botAlias: v.string(),
        userId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
        sessionAttributes: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              '<p>Application-specific information passed between Amazon Lex and a client application.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-session-attribs">Setting Session Attributes</a>.</p>',
            ),
          ),
        ),
        requestAttributes: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              '<p>Request-specific information passed between Amazon Lex and a client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don\'t create any request attributes with the prefix <code>x-amz-lex:</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-request-attribs">Setting Request Attributes</a>.</p>',
            ),
          ),
        ),
        inputText: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('The text that the user entered (Amazon Lex interprets this text).'),
        ),
        activeContexts: v.optional(
          v.pipe(
            v.pipe(v.array(ActiveContextSchema), v.minLength(0), v.maxLength(20)),
            v.description(
              "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
            ),
          ),
        ),
      }),
    )
    .output(PostTextResponseSchema),
}
