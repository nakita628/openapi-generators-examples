import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        cursor: z.string().exactOptional(),
        date_start: z.string().exactOptional(),
        date_end: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        _embedded: z
          .object({
            data: z
              .object({
                conversations: z
                  .array(ConversationListSchema)
                  .meta({ description: 'List of conversations matching the provided filter' })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        _links: z
          .object({
            first: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: ['https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            next: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            prev: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            self: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description: 'Current cursor',
            examples: [
              '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
            ],
          })
          .exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'The number of results returned on this page.', examples: [10] })
          .exactOptional(),
      }),
    ),
  getConversationsConversationIdEvents: oc
    .route({
      method: 'GET',
      path: '/conversations/{conversation_id}/events',
      tags: ['event'],
      summary: 'List Events',
    })
    .input(
      z.object({
        conversation_id: z.string(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        cursor: z.string().exactOptional(),
        start_id: z.string().exactOptional(),
        end_id: z.string().exactOptional(),
        event_type: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        _embedded: z
          .object({
            data: z
              .object({
                events: z
                  .array(AllEventsSchema)
                  .meta({ description: 'List of events matching the provided filter' })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        _links: z
          .object({
            first: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            next: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=4db03d9254d1cdaecc7b1fc15b6bf1a81f3d3151191d784f1327893f8dc96416',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            prev: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=84963f79fd25785be9706bd38bfd30c264f71964fa4edc8d8b4dd5f30bbd9f7c',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            self: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=a30e3b7a3dcda1434f64bbb1a5fa489b',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'The number of results returned on this page.', examples: [10] })
          .exactOptional(),
      }),
    ),
  getConversationsConversationIdMembers: oc
    .route({
      method: 'GET',
      path: '/conversations/{conversation_id}/members',
      tags: ['member'],
      summary: 'List Members',
    })
    .input(
      z.object({
        conversation_id: z.string(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        _embedded: z
          .object({
            data: z
              .object({
                members: z
                  .array(MemberListSchema)
                  .meta({ description: 'List of members matching the provided filter' })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        _links: z
          .object({
            first: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: ['https://api.nexmo.com/v0.2/members?order=desc&page_size=10'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            next: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            prev: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            self: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'The number of results returned on this page', examples: [10] })
          .exactOptional(),
      }),
    ),
  getUsers: oc
    .route({ method: 'GET', path: '/users', summary: 'List Users' })
    .input(
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        _embedded: z
          .object({
            data: z
              .object({
                users: z
                  .array(UserListSchema)
                  .meta({ description: 'List of users matching the provided filter' })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        _links: z
          .object({
            first: z
              .object({
                href: z
                  .string()
                  .meta({ examples: ['https://api.nexmo.com/v0.2/users?order=desc&page_size=10'] })
                  .exactOptional(),
              })
              .exactOptional(),
            next: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            prev: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            self: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description: 'Current cursor',
            examples: [
              '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
            ],
          })
          .exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'The number of results returned on this page', examples: [10] })
          .exactOptional(),
      }),
    ),
}
