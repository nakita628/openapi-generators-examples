import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateRoomRequestSchema,
  PaginationMetaSchema,
  RoomSchema,
  RoomSessionSchema,
} from '../components'

export const getRooms = os
  .route({
    method: 'GET',
    path: '/rooms',
    tags: ['Rooms'],
    summary: 'View a list of rooms.',
    successDescription: 'List rooms response.',
  })
  .input(
    type({
      'filter[date_created_at][eq]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[date_created_at][gte]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[date_created_at][lte]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[date_updated_at][eq]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[date_updated_at][gte]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[date_updated_at][lte]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[unique_name]?': type('string'),
      'include_sessions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(type({ 'data?': type(RoomSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRooms = os
  .route({
    method: 'POST',
    path: '/rooms',
    tags: ['Rooms'],
    summary: 'Create a room.',
    description: 'Synchronously create a Room.',
    successStatus: 201,
    successDescription: 'Create room response.',
  })
  .input(CreateRoomRequestSchema)
  .output(type({ 'data?': RoomSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsRoomId = os
  .route({
    method: 'GET',
    path: '/rooms/{room_id}',
    tags: ['Rooms'],
    summary: 'View a room.',
    successDescription: 'Get room response.',
  })
  .input(
    type({
      room_id: type('string.uuid'),
      'include_sessions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ 'data?': RoomSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoomsRoomId = os
  .route({
    method: 'DELETE',
    path: '/rooms/{room_id}',
    tags: ['Rooms'],
    summary: 'Delete a room.',
    description:
      "Synchronously delete a Room. Participants from that room will be kicked out, they won't be able to join that room anymore, and you won't be charged anymore for that room.",
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(type({ room_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoomsRoomIdActionsGenerateJoinClientToken = os
  .route({
    method: 'POST',
    path: '/rooms/{room_id}/actions/generate_join_client_token',
    tags: ['Rooms Client Tokens'],
    summary: 'Create Client Token to join a room.',
    description:
      'Synchronously create an Client Token to join a Room. Client Token is necessary to join a Telnyx Room. Client Token will expire after `token_ttl_secs`, a Refresh Token is also provided to refresh a Client Token, the Refresh Token expires after `refresh_token_ttl_secs`.',
    successStatus: 201,
    successDescription: 'Create room client token response.',
  })
  .input(
    type({
      room_id: type('string.uuid'),
      'refresh_token_ttl_secs?': type('number.integer >= 60 & number.integer <= 86400').describe(
        "The time to live in seconds of the Refresh Token, after that time the Refresh Token is invalid and can't be used to refresh Client Token.",
      ),
      'token_ttl_secs?': type('number.integer >= 10 & number.integer <= 3600').describe(
        "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
      ),
    }),
  )
  .output(
    type({
      'data?': type({
        'refresh_token?': 'string',
        'refresh_token_expires_at?': type('string').describe(
          'ISO 8601 timestamp when the refresh token expires.',
        ),
        'token?': 'string',
        'token_expires_at?': type('string').describe('ISO 8601 timestamp when the token expires.'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoomsRoomIdActionsRefreshClientToken = os
  .route({
    method: 'POST',
    path: '/rooms/{room_id}/actions/refresh_client_token',
    tags: ['Rooms Client Tokens'],
    summary: 'Refresh Client Token to join a room.',
    description:
      'Synchronously refresh an Client Token to join a Room. Client Token is necessary to join a Telnyx Room. Client Token will expire after `token_ttl_secs`.',
    successStatus: 201,
    successDescription: 'Refresh room client token response.',
  })
  .input(
    type({
      room_id: type('string.uuid'),
      refresh_token: type('string'),
      'token_ttl_secs?': type('number.integer >= 10 & number.integer <= 3600').describe(
        "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
      ),
    }),
  )
  .output(
    type({
      'data?': type({
        'token?': 'string',
        'token_expires_at?': type('string').describe('ISO 8601 timestamp when the token expires.'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsRoomIdSessions = os
  .route({
    method: 'GET',
    path: '/rooms/{room_id}/sessions',
    tags: ['Rooms'],
    summary: 'View a list of room sessions.',
    successDescription: 'List room sessions response.',
  })
  .input(
    type({
      room_id: type('string.uuid'),
      'filter[date_created_at][eq]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[date_created_at][gte]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[date_created_at][lte]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[date_updated_at][eq]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[date_updated_at][gte]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[date_updated_at][lte]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[date_ended_at][eq]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[date_ended_at][gte]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[date_ended_at][lte]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter[active]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_participants?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(type({ 'data?': type(RoomSessionSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
