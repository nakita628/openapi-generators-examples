import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'order?': type("'asc' | 'desc'"),
        'cursor?': type('string'),
        'date_start?': type('string'),
        'date_end?': type('string'),
      }),
    )
    .output(
      type({
        '_embedded?': type({
          'data?': type({
            'conversations?': type(ConversationListSchema)
              .array()
              .describe('List of conversations matching the provided filter'),
          }),
        }),
        '_links?': type({
          'first?': type({ 'href?': 'string' }),
          'next?': type({ 'href?': 'string' }),
          'prev?': type({ 'href?': 'string' }),
          'self?': type({ 'href?': 'string' }),
        }),
        'cursor?': type('string').describe('Current cursor'),
        'page_size?': type('number.integer').describe(
          'The number of results returned on this page.',
        ),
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
      type({
        conversation_id: type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'order?': type("'asc' | 'desc'"),
        'cursor?': type('string'),
        'start_id?': type('string'),
        'end_id?': type('string'),
        'event_type?': type('string'),
      }),
    )
    .output(
      type({
        '_embedded?': type({
          'data?': type({
            'events?': type(AllEventsSchema)
              .array()
              .describe('List of events matching the provided filter'),
          }),
        }),
        '_links?': type({
          'first?': type({ 'href?': 'string' }),
          'next?': type({ 'href?': 'string' }),
          'prev?': type({ 'href?': 'string' }),
          'self?': type({ 'href?': 'string' }),
        }),
        'page_size?': type('number.integer').describe(
          'The number of results returned on this page.',
        ),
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
      type({
        conversation_id: type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'order?': type("'asc' | 'desc'"),
        'cursor?': type('string'),
      }),
    )
    .output(
      type({
        '_embedded?': type({
          'data?': type({
            'members?': type(MemberListSchema)
              .array()
              .describe('List of members matching the provided filter'),
          }),
        }),
        '_links?': type({
          'first?': type({ 'href?': 'string' }),
          'next?': type({ 'href?': 'string' }),
          'prev?': type({ 'href?': 'string' }),
          'self?': type({ 'href?': 'string' }),
        }),
        'page_size?': type('number.integer').describe(
          'The number of results returned on this page',
        ),
      }),
    ),
  getUsers: oc
    .route({ method: 'GET', path: '/users', summary: 'List Users' })
    .input(
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'order?': type("'asc' | 'desc'"),
        'cursor?': type('string'),
      }),
    )
    .output(
      type({
        '_embedded?': type({
          'data?': type({
            'users?': type(UserListSchema)
              .array()
              .describe('List of users matching the provided filter'),
          }),
        }),
        '_links?': type({
          'first?': type({ 'href?': 'string' }),
          'next?': type({ 'href?': 'string' }),
          'prev?': type({ 'href?': 'string' }),
          'self?': type({ 'href?': 'string' }),
        }),
        'cursor?': type('string').describe('Current cursor'),
        'page_size?': type('number.integer').describe(
          'The number of results returned on this page',
        ),
      }),
    ),
}
