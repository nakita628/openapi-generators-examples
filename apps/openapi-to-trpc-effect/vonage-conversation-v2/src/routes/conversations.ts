import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AllEventsSchema, ConversationListSchema, MemberListSchema } from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
          cursor: Schema.optionalKey(Schema.String),
          date_start: Schema.optionalKey(Schema.String),
          date_end: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({
              data: Schema.optionalKey(
                Schema.Struct({
                  conversations: Schema.optionalKey(
                    Schema.Array(ConversationListSchema).annotate({
                      description: 'List of conversations matching the provided filter',
                    }),
                  ),
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Struct({
              first: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
              next: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                      ],
                    }),
                  ),
                }),
              ),
              prev: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                      ],
                    }),
                  ),
                }),
              ),
              self: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                      ],
                    }),
                  ),
                }),
              ),
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Current cursor',
              jsonSchemaExamples: [
                '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
              ],
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of results returned on this page.',
              jsonSchemaExamples: [10],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
          cursor: Schema.optionalKey(Schema.String),
          start_id: Schema.optionalKey(Schema.String),
          end_id: Schema.optionalKey(Schema.String),
          event_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({
              data: Schema.optionalKey(
                Schema.Struct({
                  events: Schema.optionalKey(
                    Schema.Array(AllEventsSchema).annotate({
                      description: 'List of events matching the provided filter',
                    }),
                  ),
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Struct({
              first: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
              next: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=4db03d9254d1cdaecc7b1fc15b6bf1a81f3d3151191d784f1327893f8dc96416',
                      ],
                    }),
                  ),
                }),
              ),
              prev: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=84963f79fd25785be9706bd38bfd30c264f71964fa4edc8d8b4dd5f30bbd9f7c',
                      ],
                    }),
                  ),
                }),
              ),
              self: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=a30e3b7a3dcda1434f64bbb1a5fa489b',
                      ],
                    }),
                  ),
                }),
              ),
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of results returned on this page.',
              jsonSchemaExamples: [10],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({
              data: Schema.optionalKey(
                Schema.Struct({
                  members: Schema.optionalKey(
                    Schema.Array(MemberListSchema).annotate({
                      description: 'List of members matching the provided filter',
                    }),
                  ),
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Struct({
              first: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/v0.2/members?order=desc&page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
              next: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                      ],
                    }),
                  ),
                }),
              ),
              prev: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                      ],
                    }),
                  ),
                }),
              ),
              self: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                      ],
                    }),
                  ),
                }),
              ),
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of results returned on this page',
              jsonSchemaExamples: [10],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
