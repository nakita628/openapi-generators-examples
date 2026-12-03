import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
} from '../components'

const t = initTRPC.create()

export const botsRouter = t.router({
  getBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionId: t.procedure
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botAliasId: z.string(),
        localeId: z.string().min(1),
        sessionId: z
          .string()
          .regex(/[0-9a-zA-Z._:-]+/)
          .min(2)
          .max(100),
      }),
    )
    .output(GetSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionId: t.procedure
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botAliasId: z.string(),
        localeId: z.string().min(1),
        sessionId: z
          .string()
          .regex(/[0-9a-zA-Z._:-]+/)
          .min(2)
          .max(100),
        messages: z
          .array(MessageSchema)
          .max(10)
          .meta({
            description:
              'A list of messages to send to the user. Messages are sent in the order that they are defined in the list.',
          })
          .exactOptional(),
        sessionState: z
          .object({
            dialogAction: z
              .intersection(
                DialogActionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The next step that Amazon Lex V2 should take in the conversation with a user.',
                  }),
              )
              .exactOptional(),
            intent: z
              .intersection(
                IntentSchema,
                z
                  .any()
                  .meta({ description: 'The active intent that Amazon Lex V2 is processing.' }),
              )
              .exactOptional(),
            activeContexts: z
              .intersection(
                ActiveContextsListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
                  }),
              )
              .exactOptional(),
            sessionAttributes: z
              .intersection(
                StringMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
                  }),
              )
              .exactOptional(),
            originatingRequestId: z
              .intersection(
                NonEmptyStringSchema,
                z.any().meta({ description: 'A unique identifier for a specific request.' }),
              )
              .exactOptional(),
            runtimeHints: z
              .intersection(
                RuntimeHintsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: "The state of the user's session with Amazon Lex V2." }),
        requestAttributes: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              "<p>Request-specific information passed between Amazon Lex V2 and the client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
          })
          .exactOptional(),
      }),
    )
    .output(PutSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionId: t.procedure
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botAliasId: z.string(),
        localeId: z.string().min(1),
        sessionId: z
          .string()
          .regex(/[0-9a-zA-Z._:-]+/)
          .min(2)
          .max(100),
      }),
    )
    .output(DeleteSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdText: t.procedure
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botAliasId: z.string(),
        localeId: z.string().min(1),
        sessionId: z
          .string()
          .regex(/[0-9a-zA-Z._:-]+/)
          .min(2)
          .max(100),
        text: z
          .string()
          .min(1)
          .max(1024)
          .meta({
            description: 'The text that the user entered. Amazon Lex V2 interprets this text.',
          }),
        sessionState: z
          .object({
            dialogAction: z
              .intersection(
                DialogActionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The next step that Amazon Lex V2 should take in the conversation with a user.',
                  }),
              )
              .exactOptional(),
            intent: z
              .intersection(
                IntentSchema,
                z
                  .any()
                  .meta({ description: 'The active intent that Amazon Lex V2 is processing.' }),
              )
              .exactOptional(),
            activeContexts: z
              .intersection(
                ActiveContextsListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
                  }),
              )
              .exactOptional(),
            sessionAttributes: z
              .intersection(
                StringMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
                  }),
              )
              .exactOptional(),
            originatingRequestId: z
              .intersection(
                NonEmptyStringSchema,
                z.any().meta({ description: 'A unique identifier for a specific request.' }),
              )
              .exactOptional(),
            runtimeHints: z
              .intersection(
                RuntimeHintsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: "The state of the user's session with Amazon Lex V2." })
          .exactOptional(),
        requestAttributes: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              "<p>Request-specific information passed between the client application and Amazon Lex V2 </p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
          })
          .exactOptional(),
      }),
    )
    .output(RecognizeTextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentType:
    t.procedure
      .input(
        z.object({
          botId: z
            .string()
            .regex(/^[0-9a-zA-Z]+$/)
            .length(10),
          botAliasId: z.string(),
          localeId: z.string().min(1),
          sessionId: z
            .string()
            .regex(/[0-9a-zA-Z._:-]+/)
            .min(2)
            .max(100),
          inputStream: z
            .string()
            .meta({
              description:
                'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
            })
            .exactOptional(),
        }),
      )
      .output(RecognizeUtteranceResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
