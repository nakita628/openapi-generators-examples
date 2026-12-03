import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AllEventsSchema,
  ConversationListSchema,
  MemberListSchema,
  UserListSchema,
} from './components'

export const contract = {
  getConversations: oc
    .route({
      method: 'GET',
      path: '/conversations',
      tags: ['conversation'],
      summary: 'List Conversations',
      description:
        "Please note that not all data is available in the list endpoint. Once \nyou've identified the conversation you need to work with, use the \n[GET /conversations/:id](#get-conversation) endpoint to fetch all of the conversation details\n",
    })
    .input(
      v.object({
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
        cursor: v.optional(v.string()),
        date_start: v.optional(v.string()),
        date_end: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          _embedded: v.partial(
            v.object({
              data: v.partial(
                v.object({
                  conversations: v.pipe(
                    v.array(ConversationListSchema),
                    v.description('List of conversations matching the provided filter'),
                  ),
                }),
              ),
            }),
          ),
          _links: v.partial(
            v.object({
              first: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
              next: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                      ],
                    }),
                  ),
                }),
              ),
              prev: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                      ],
                    }),
                  ),
                }),
              ),
              self: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                      ],
                    }),
                  ),
                }),
              ),
            }),
          ),
          cursor: v.pipe(
            v.string(),
            v.description('Current cursor'),
            v.metadata({
              examples: [
                '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
              ],
            }),
          ),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results returned on this page.'),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
    ),
  getConversationsConversationIdEvents: oc
    .route({
      method: 'GET',
      path: '/conversations/{conversation_id}/events',
      tags: ['event'],
      summary: 'List Events',
    })
    .input(
      v.object({
        conversation_id: v.string(),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
        cursor: v.optional(v.string()),
        start_id: v.optional(v.string()),
        end_id: v.optional(v.string()),
        event_type: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          _embedded: v.partial(
            v.object({
              data: v.partial(
                v.object({
                  events: v.pipe(
                    v.array(AllEventsSchema),
                    v.description('List of events matching the provided filter'),
                  ),
                }),
              ),
            }),
          ),
          _links: v.partial(
            v.object({
              first: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
              next: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=4db03d9254d1cdaecc7b1fc15b6bf1a81f3d3151191d784f1327893f8dc96416',
                      ],
                    }),
                  ),
                }),
              ),
              prev: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=84963f79fd25785be9706bd38bfd30c264f71964fa4edc8d8b4dd5f30bbd9f7c',
                      ],
                    }),
                  ),
                }),
              ),
              self: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=a30e3b7a3dcda1434f64bbb1a5fa489b',
                      ],
                    }),
                  ),
                }),
              ),
            }),
          ),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results returned on this page.'),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
    ),
  getConversationsConversationIdMembers: oc
    .route({
      method: 'GET',
      path: '/conversations/{conversation_id}/members',
      tags: ['member'],
      summary: 'List Members',
    })
    .input(
      v.object({
        conversation_id: v.string(),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          _embedded: v.partial(
            v.object({
              data: v.partial(
                v.object({
                  members: v.pipe(
                    v.array(MemberListSchema),
                    v.description('List of members matching the provided filter'),
                  ),
                }),
              ),
            }),
          ),
          _links: v.partial(
            v.object({
              first: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://api.nexmo.com/v0.2/members?order=desc&page_size=10'],
                    }),
                  ),
                }),
              ),
              next: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                      ],
                    }),
                  ),
                }),
              ),
              prev: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                      ],
                    }),
                  ),
                }),
              ),
              self: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                      ],
                    }),
                  ),
                }),
              ),
            }),
          ),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results returned on this page'),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
    ),
  getUsers: oc
    .route({ method: 'GET', path: '/users', summary: 'List Users' })
    .input(
      v.object({
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          _embedded: v.partial(
            v.object({
              data: v.partial(
                v.object({
                  users: v.pipe(
                    v.array(UserListSchema),
                    v.description('List of users matching the provided filter'),
                  ),
                }),
              ),
            }),
          ),
          _links: v.partial(
            v.object({
              first: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://api.nexmo.com/v0.2/users?order=desc&page_size=10'],
                    }),
                  ),
                }),
              ),
              next: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                      ],
                    }),
                  ),
                }),
              ),
              prev: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                      ],
                    }),
                  ),
                }),
              ),
              self: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                      ],
                    }),
                  ),
                }),
              ),
            }),
          ),
          cursor: v.pipe(
            v.string(),
            v.description('Current cursor'),
            v.metadata({
              examples: [
                '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
              ],
            }),
          ),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results returned on this page'),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
    ),
}
